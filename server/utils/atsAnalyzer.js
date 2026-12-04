import { createRequire } from 'module';
import mammoth from 'mammoth';
import { getKnowledgeBase, findBestRoleMatch } from '../data/knowledgeBase.js';
import { analyzeResumeQuality } from './resumeQualityAnalyzer.js';

const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse/lib/pdf-parse.js');

/**
 * Extract plain text from uploaded resume files (.pdf, .docx, .txt).
 */
export async function extractTextFromFile(file) {
  if (!file) return '';

  const name = (file.originalname || '').toLowerCase();
  const mime = (file.mimetype || '').toLowerCase();

  let raw = '';

  if (mime === 'application/pdf' || name.endsWith('.pdf')) {
    const parsed = await pdfParse(file.buffer);
    raw = parsed.text || '';
  } else if (
    mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    name.endsWith('.docx')
  ) {
    const result = await mammoth.extractRawText({ buffer: file.buffer });
    raw = result.value || '';
  } else if (mime === 'application/msword' || name.endsWith('.doc')) {
    // Legacy binary .doc fallback: extract readable ASCII/UTF-8 runs
    raw = file.buffer
      .toString('latin1')
      .replace(/[^\x20-\x7E\n\r\t]/g, ' ')
      .replace(/[ \t]{3,}/g, '\n');
  } else if (mime === 'text/plain' || name.endsWith('.txt')) {
    raw = file.buffer.toString('utf-8');
  } else {
    raw = file.buffer.toString('utf-8').replace(/[^\x20-\x7E\n\r\t]/g, ' ');
  }

  return raw
    .replace(/\u0000/g, '')
    .replace(/\uFB01/g, 'fi')
    .replace(/\uFB02/g, 'fl')
    .replace(/\r\n?/g, '\n')
    .trim();
}

const ACTION_VERBS = [
  'accelerated', 'achieved', 'architected', 'automated', 'built', 'created',
  'decreased', 'delivered', 'designed', 'developed', 'engineered', 'enhanced',
  'established', 'expanded', 'generated', 'implemented', 'improved', 'increased',
  'integrated', 'launched', 'led', 'managed', 'maximized', 'migrated', 'modernized',
  'optimized', 'orchestrated', 'overhauled', 'reduced', 'revamped', 'scaled',
  'spearheaded', 'streamlined', 'transformed',
];

const STOP_WORDS = new Set([
  'about', 'their', 'there', 'which', 'would', 'should', 'could', 'years',
  'experience', 'company', 'position', 'responsibilities', 'qualifications',
  'looking', 'working', 'required', 'preferred', 'strong', 'using', 'build',
  'teams', 'including', 'skills', 'ability', 'across', 'ensure', 'through',
]);

// Short single-letter or common-word skills need case-sensitive or stricter matching
const CASE_SENSITIVE_ALIASES = new Set(['go', 'c', 'r', 'f#']);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function stripUrlsAndEmails(text) {
  return String(text || '')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/\b(?:www\.)?(?:linkedin|github|gitlab|bitbucket)\.com\/\S+/gi, ' ')
    .replace(/\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g, ' ');
}

function textHasSkill(rawText, lowerText, skillObj) {
  const aliases = skillObj.aliases && skillObj.aliases.length > 0
    ? skillObj.aliases
    : [skillObj.key];

  for (const alias of aliases) {
    const a = alias.trim();
    if (!a || a.length < 1) continue;

    // Avoid matching overly short tokens unless explicitly case-sensitive
    if (a.length === 1 && !CASE_SENSITIVE_ALIASES.has(a)) continue;

    if (CASE_SENSITIVE_ALIASES.has(a)) {
      const upper = a === 'go' ? 'Go' : a.toUpperCase();
      const csRegex = new RegExp(`(?:^|[^A-Za-z0-9_])${escapeRegex(upper)}(?:$|[^A-Za-z0-9_])`);
      if (csRegex.test(rawText)) return true;
      continue;
    }

    if (a === 'js' || a === 'ts') {
      const noDotRegex = new RegExp(`(?:^|[^a-z0-9_.])` + escapeRegex(a) + `(?:$|[^a-z0-9_])`, 'i');
      if (noDotRegex.test(lowerText)) return true;
      continue;
    }

    const regex = new RegExp(`(?:^|[^a-z0-9_])${escapeRegex(a.toLowerCase())}(?:$|[^a-z0-9_])`, 'i');
    if (regex.test(lowerText)) return true;
  }

  return false;
}

export function runAtsAnalysis(resumeText, jobDescriptionText, roleTitle = '', experienceLevel = 'Mid-Level') {
  const rawResume = resumeText || '';
  const rawJd = jobDescriptionText || '';
  const resume = rawResume.toLowerCase();
  const cleanResumeForSkills = stripUrlsAndEmails(rawResume);
  const cleanResumeLowerForSkills = cleanResumeForSkills.toLowerCase();
  const jd = rawJd.toLowerCase();
  const role = (roleTitle || '').toLowerCase();

  const { skills: catalogSkills, roles: catalogRoles, skillMap, learningMap } = getKnowledgeBase();
  const benchmarkRole = findBestRoleMatch(roleTitle);

  // Use top 450 high-signal skills from our 1,221-skill catalog + any skills from the matched role benchmark
  const candidateSkillsMap = new Map();
  for (const s of catalogSkills.slice(0, 450)) {
    candidateSkillsMap.set(s.key, s);
  }
  if (benchmarkRole) {
    for (const k of [...(benchmarkRole.essentialSkills || []), ...(benchmarkRole.optionalSkills || [])]) {
      if (skillMap.has(k)) candidateSkillsMap.set(k, skillMap.get(k));
    }
  }

  // Step 1: Collect ALL target/JD skill keys FIRST so matched, missing & extra are 100% mutually exclusive
  const jdSkillKeys = new Set();
  for (const skillObj of candidateSkillsMap.values()) {
    const inJd =
      textHasSkill(rawJd, jd, skillObj) ||
      (role && textHasSkill(roleTitle, role, skillObj));
    if (inJd) {
      jdSkillKeys.add(skillObj.key);
    }
  }

  // If the JD was omitted or brief (< 4 extracted skills) and we found a benchmark role,
  // include the benchmark role's essential skills cleanly.
  if (jdSkillKeys.size < 4 && benchmarkRole && benchmarkRole.essentialSkills) {
    for (const key of benchmarkRole.essentialSkills) {
      if (skillMap.has(key)) {
        jdSkillKeys.add(key);
      }
    }
  }

  // Step 2: Classify every candidate skill accurately against the sanitized resume text
  const matchedSkillObjs = [];
  const missingSkillObjs = [];
  const extraSkillObjs = [];

  for (const skillObj of candidateSkillsMap.values()) {
    const inResume = textHasSkill(cleanResumeForSkills, cleanResumeLowerForSkills, skillObj);

    if (jdSkillKeys.has(skillObj.key)) {
      if (inResume) {
        matchedSkillObjs.push(skillObj);
      } else {
        missingSkillObjs.push(skillObj);
      }
    } else if (inResume && skillObj.demandWeight >= 0.15) {
      extraSkillObjs.push(skillObj);
    }
  }

  // Sort matched & missing by Stack Overflow 2025 demandWeight descending
  matchedSkillObjs.sort((a, b) => (b.demandWeight || 0) - (a.demandWeight || 0));
  missingSkillObjs.sort((a, b) => (b.demandWeight || 0) - (a.demandWeight || 0));
  extraSkillObjs.sort((a, b) => (b.demandWeight || 0) - (a.demandWeight || 0));

  // Demand-weighted skill alignment score
  let matchedWeight = 0;
  let totalWeight = 0;
  for (const s of matchedSkillObjs) {
    const w = 1 + (s.demandWeight || 0);
    matchedWeight += w;
    totalWeight += w;
  }
  for (const s of missingSkillObjs) {
    totalWeight += 1 + (s.demandWeight || 0);
  }

  const skillScore = totalWeight === 0
    ? 65
    : Math.min(100, Math.round((matchedWeight / totalWeight) * 100));

  // Keyword relevance (non-stop-word JD terms)
  const jdWords = rawJd
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 4 && !STOP_WORDS.has(w));

  const wordFreq = {};
  jdWords.forEach((w) => {
    wordFreq[w] = (wordFreq[w] || 0) + 1;
  });

  const topJdKeywords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 16)
    .map(([word]) => word);

  const matchedKeywords = topJdKeywords.filter((k) => resume.includes(k));
  const missingKeywords = topJdKeywords.filter((k) => !resume.includes(k));
  let keywordScore = 60;
  if (topJdKeywords.length > 0) {
    keywordScore = Math.min(100, Math.round((matchedKeywords.length / topJdKeywords.length) * 100));
  } else if (benchmarkRole) {
    // When JD is omitted, compute keyword alignment from role title + benchmark stack coverage
    const roleTerms = (benchmarkRole.title || '').toLowerCase().split(/\s+/).filter((w) => w.length > 2);
    const roleHits = roleTerms.filter((t) => resume.includes(t)).length;
    const roleFactor = roleTerms.length > 0 ? roleHits / roleTerms.length : 0.5;
    keywordScore = Math.min(100, Math.round(skillScore * 0.75 + roleFactor * 25));
  }

  // Deep Format, Whitespace, Bullet Point & Grammar Quality Audit
  const qualityReport = analyzeResumeQuality(rawResume, roleTitle, catalogSkills);
  const { formatAudit, bulletAudit, grammarAudit, extractedProfile } = qualityReport;

  // Structural & ATS Checks
  const checks = [];

  const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(rawResume);
  const hasPhone = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(rawResume);
  const hasLinkedIn = /linkedin\.com/i.test(rawResume);
  const hasGithub = /github\.com/i.test(rawResume);

  checks.push({
    id: 'contact_info',
    title: 'Contact & Profile Headers',
    status: hasEmail && hasPhone ? 'passed' : hasEmail || hasPhone ? 'warning' : 'failed',
    message:
      hasEmail && hasPhone
        ? 'Email address and phone number detected cleanly.'
        : 'Add both an email address and phone number for ATS recruiter indexing.',
    impact: 'High',
  });

  const hasSummary = /(summary|profile|about me|objective)/i.test(rawResume);
  const hasExperience = /(experience|employment|work history|career)/i.test(rawResume);
  const hasEducation = /(education|academic|university|degree)/i.test(rawResume);
  const hasSkillsSection = /(skills|technologies|competencies|tech stack)/i.test(rawResume);

  const sectionsCount = [hasSummary, hasExperience, hasEducation, hasSkillsSection].filter(Boolean).length;
  checks.push({
    id: 'section_structure',
    title: 'Standard ATS Sections',
    status: sectionsCount >= 4 ? 'passed' : sectionsCount >= 2 ? 'warning' : 'failed',
    message:
      sectionsCount >= 4
        ? 'All 4 core sections (Summary, Experience, Education, Skills) present.'
        : `Detected ${sectionsCount}/4 standard sections. Use clear headings for reliable parsing.`,
    impact: 'High',
  });

  const metricMatches =
    rawResume.match(/\b(?:\d+[%kK+]?|\$\d+[\w]*|\d+\s*(?:users|clients|percent|days|hours|months|years|members|teams|projects))\b/g) || [];
  const metricsScore = Math.min(100, metricMatches.length * 16);
  checks.push({
    id: 'quantifiable_metrics',
    title: 'Quantified Business Impact',
    status: metricMatches.length >= 4 ? 'passed' : metricMatches.length >= 1 ? 'warning' : 'failed',
    message:
      metricMatches.length >= 4
        ? `Strong measurable outcomes found (${metricMatches.length} quantified metrics).`
        : 'Include numbers and percentages (e.g., "Reduced latency by 35%", "Served 50k+ users").',
    impact: 'High',
  });

  const foundActionVerbs = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, 'i').test(resume));
  const actionVerbRatio = Math.min(100, Math.round((foundActionVerbs.length / 8) * 100));
  checks.push({
    id: 'action_verbs',
    title: 'Leadership & Action Verbs',
    status: foundActionVerbs.length >= 5 ? 'passed' : foundActionVerbs.length >= 2 ? 'warning' : 'failed',
    message:
      foundActionVerbs.length >= 5
        ? `Strong action verbs used (${foundActionVerbs.slice(0, 4).join(', ')}).`
        : 'Lead experience bullets with high-impact verbs like Architected, Engineered, or Scaled.',
    impact: 'Medium',
  });

  const wordCount = rawResume.trim().split(/\s+/).filter(Boolean).length;
  const isOptimalLength = wordCount >= 280 && wordCount <= 1050;
  checks.push({
    id: 'length_check',
    title: 'Length & Readability Density',
    status: isOptimalLength ? 'passed' : wordCount > 0 ? 'warning' : 'failed',
    message: isOptimalLength
      ? `Optimal length (${wordCount} words — ideal 1 to 2 page density).`
      : wordCount < 280
        ? `Brief resume (${wordCount} words). Expand project impact and technical scope.`
        : `Dense resume (${wordCount} words). Trim older bullets to keep focus tight.`,
    impact: 'Medium',
  });

  const passScore = checks.filter((c) => c.status === 'passed').length * 20;
  const warnScore = checks.filter((c) => c.status === 'warning').length * 10;
  const baseStructureScore = Math.min(100, passScore + warnScore);
  const formattingScore = Math.min(100, Math.round(baseStructureScore * 0.5 + formatAudit.score * 0.5));
  const bulletScore = bulletAudit.score;
  const grammarScore = grammarAudit.score;
  const experienceScore = Math.min(100, Math.round(metricsScore * 0.45 + actionVerbRatio * 0.25 + bulletScore * 0.3));

  const overallScore = Math.min(
    99,
    Math.max(
      14,
      Math.round(
        skillScore * 0.38 +
          keywordScore * 0.20 +
          formattingScore * 0.14 +
          bulletScore * 0.14 +
          grammarScore * 0.14
      )
    )
  );

  // Best-Fit Job Roles directly computed from detected resume skills (filter out generic "All Other" / sparse O*NET roles)
  const resumeSkillSet = new Set(
    [...matchedSkillObjs, ...extraSkillObjs].map((s) => s.name.toLowerCase())
  );
  const matchedRoles = (catalogRoles || [])
    .filter((r) => (r.essentialSkills || []).length >= 3 && !/all other/i.test(r.title || ''))
    .map((r) => {
      const essential = r.essentialSkills || [];
      const optional = r.optionalSkills || [];
      const hits = [];
      const gaps = [];
      for (const s of essential) {
        const clean = s.toLowerCase();
        const escaped = escapeRegex(clean);
        const present =
          resumeSkillSet.has(clean) ||
          new RegExp(`(?:^|[^a-z0-9_])${escaped}(?:$|[^a-z0-9_])`, 'i').test(cleanResumeLowerForSkills);
        if (present) hits.push(s);
        else gaps.push(s);
      }
      let optHits = 0;
      for (const s of optional) {
        if (cleanResumeLowerForSkills.includes(s.toLowerCase())) optHits += 1;
      }
      const matchPct = Math.min(
        98,
        Math.max(18, Math.round((hits.length / essential.length) * 85 + Math.min(15, optHits * 4)))
      );
      return {
        slug: r.slug,
        title: r.title,
        category: r.category,
        matchPct,
        matchedCount: hits.length,
        totalEssential: essential.length,
        matchedSkills: hits.slice(0, 5),
        missingSkills: gaps.slice(0, 4),
        demandCount: r.soRespondentCount || 0,
      };
    })
    .filter((r) => r.matchedCount > 0)
    .sort(
      (a, b) =>
        (b.matchedCount * 10 + b.matchPct) - (a.matchedCount * 10 + a.matchPct) ||
        b.matchPct - a.matchPct ||
        b.demandCount - a.demandCount
    )
    .slice(0, 4);

  // Grounded Learning Roadmap for Missing Skills
  const learningRoadmap = [];
  for (const ms of missingSkillObjs.slice(0, 6)) {
    const curated = learningMap.get(ms.key);
    if (curated) {
      learningRoadmap.push(curated);
    } else {
      learningRoadmap.push({
        skillKey: ms.key,
        skillName: ms.name,
        priority: ms.demandWeight >= 0.4 ? 'High Market Demand' : 'Role Requirement',
        estimatedHours: 8,
        docsUrl: `https://www.google.com/search?q=${encodeURIComponent(ms.name + ' official documentation')}`,
        topics: [
          `${ms.name} Core Concepts`,
          'Production Best Practices',
          'Integration & Testing',
        ],
        projectIdea: ms.description
          ? `${ms.description.slice(0, 140)}... Build a focused mini-project showcasing ${ms.name}.`
          : `Build and document a hands-on feature using ${ms.name} and add measurable results to your resume.`,
      });
    }
  }

  // Actionable Recommendations
  const recommendations = [];
  const missingNames = missingSkillObjs.map((s) => s.name);

  if (missingNames.length > 0) {
    recommendations.push({
      type: 'critical',
      category: 'Skill Gap',
      builderAction: 'skills',
      title: `Add missing high-demand skills: ${missingNames.slice(0, 4).join(', ')}`,
      description: `Based on the ${roleTitle || 'target role'} specification${benchmarkRole?.soRespondentCount ? ` and Stack Overflow 2025 benchmarks (${benchmarkRole.soRespondentCount.toLocaleString()} devs)` : ''}, prioritize ${missingNames.slice(0, 6).join(', ')}.`,
    });
  }

  if (grammarAudit.totalIssues > 0) {
    const sampleFixes = grammarAudit.issues
      .slice(0, 2)
      .map((i) => `"${i.found}" → "${i.suggestion}"`)
      .join('; ');
    recommendations.push({
      type: grammarAudit.counts.spelling > 0 || grammarAudit.counts.grammar > 0 ? 'critical' : 'high',
      category: 'Grammar & Spelling',
      builderAction: 'grammar',
      title: `Fix ${grammarAudit.totalIssues} grammar, spelling, or punctuation issue${grammarAudit.totalIssues > 1 ? 's' : ''}`,
      description: `Caught writing slips (${sampleFixes}). Clean mechanics prevent automated parser misreads and improve recruiter trust.`,
    });
  }

  if (bulletAudit.score < 75 || bulletAudit.rewriteSuggestions.length > 0) {
    recommendations.push({
      type: 'high',
      category: 'Bullet Strength',
      builderAction: 'bullets',
      title:
        bulletAudit.totalBullets < 5
          ? 'Structure achievements into crisp 1–2 line bullet points'
          : `Upgrade ${Math.max(bulletAudit.rewriteSuggestions.length, 1)} weak or long bullet points`,
      description:
        'Start every experience and project bullet with a strong past-tense verb (Architected, Engineered, Optimized) and keep each point under 25 words.',
    });
  }

  if (formatAudit.score < 80) {
    recommendations.push({
      type: 'high',
      category: 'Layout & Spacing',
      builderAction: 'format',
      title: 'Standardize spacing, whitespace & section margins',
      description:
        'Detected uneven spacing, mixed bullet/date formatting, or dense text blocks. Re-exporting from Resume Builder gives clean Classic Serif ATS margins.',
    });
  }

  if (metricMatches.length < 3) {
    recommendations.push({
      type: 'critical',
      category: 'Quantified Impact',
      builderAction: 'bullets',
      title: 'Back achievements with concrete numbers',
      description:
        'Recruiters and modern ATS rankers score quantified achievements higher. Add percentages, latency reductions, test coverage, or user counts to your experience bullets.',
    });
  }

  if (role && !resume.includes(role)) {
    recommendations.push({
      type: 'high',
      category: 'Role Alignment',
      builderAction: 'summary',
      title: `Align headline to "${roleTitle}"`,
      description: `Mirror the exact target title "${roleTitle}" in your professional summary so keyword matchers immediately classify your profile.`,
    });
  }

  if (foundActionVerbs.length < 5) {
    recommendations.push({
      type: 'medium',
      category: 'Language & Tone',
      builderAction: 'bullets',
      title: 'Strengthen bullet openings with action verbs',
      description:
        'Replace passive statements ("Worked on...") with decisive ownership verbs like Architected, Automated, Delivered, or Spearheaded.',
    });
  }

  if (!hasLinkedIn || !hasGithub) {
    recommendations.push({
      type: 'medium',
      category: 'Portfolio Signals',
      builderAction: 'personal',
      title: 'Include GitHub & LinkedIn links',
      description:
        'Technical screeners look for live repositories and verified profiles. Add clean URLs for GitHub and LinkedIn in your contact header.',
    });
  }

  // Enrich extracted profile with an AI-crafted summary ready for Resume Builder
  const topMatchedForSummary = matchedSkillObjs.slice(0, 5).map((s) => s.name);
  const targetDisplayRole = (roleTitle || benchmarkRole?.title || 'Software Developer').trim();
  const suggestedSummary = `Results-driven ${targetDisplayRole} with hands-on experience designing and shipping scalable applications${
    topMatchedForSummary.length > 0 ? ` using ${topMatchedForSummary.join(', ')}` : ''
  }. Focused on clean architecture, measurable product performance, and reliable delivery.`;

  let verdict = {
    title: 'Strong Match',
    description:
      'Your resume aligns well with the target role requirements and clears standard ATS parsing benchmarks.',
    color: 'emerald',
    percentile: 'Top 10% tier',
  };

  if (overallScore < 50) {
    verdict = {
      title: 'Needs Work',
      description:
        'Major skill and keyword gaps lower your screening probability. Address the missing skills and structure items first.',
      color: 'rose',
      percentile: 'Below threshold',
    };
  } else if (overallScore < 75) {
    verdict = {
      title: 'Moderate Match',
      description:
        'Solid baseline, though adding the missing role-specific keywords and metrics can lift you into the top candidate tier.',
      color: 'amber',
      percentile: 'Top 35% tier',
    };
  }

  return {
    overallScore,
    verdict,
    metrics: {
      skillScore,
      keywordScore,
      formattingScore,
      bulletScore,
      grammarScore,
      experienceScore,
    },
    skills: {
      matched: matchedSkillObjs.map((s) => s.name),
      missing: missingSkillObjs.map((s) => s.name),
      extraInResume: extraSkillObjs.slice(0, 12).map((s) => s.name),
      totalRequired: jdSkillKeys.size,
    },
    keywordBreakdown: {
      matched: matchedKeywords.slice(0, 14),
      missing: missingKeywords.slice(0, 14),
    },
    checks,
    formatAudit,
    bulletAudit,
    grammarAudit,
    matchedRoles,
    extractedProfile: {
      ...extractedProfile,
      suggestedSummary,
    },
    recommendations,
    roleInsights: benchmarkRole
      ? {
          benchmarkRole: benchmarkRole.title,
          category: benchmarkRole.category,
          onetCode: benchmarkRole.onetCode,
          soDevType: benchmarkRole.soDevType,
          soRespondentCount: benchmarkRole.soRespondentCount || 0,
          riasec: benchmarkRole.riasec,
          topMarketStack: (benchmarkRole.topMarketStack || []).slice(0, 10),
          learningRoadmap,
        }
      : {
          benchmarkRole: roleTitle || 'Custom Tech Role',
          category: 'Technology',
          soRespondentCount: 0,
          riasec: null,
          topMarketStack: [],
          learningRoadmap,
        },
    wordCount,
    analyzedAt: new Date().toISOString(),
  };
}
