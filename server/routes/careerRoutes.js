import express from 'express';
import crypto from 'crypto';
import { protect } from '../middleware/authMiddleware.js';
import { isMongoConnected } from '../config/db.js';
import Feedback from '../models/Feedback.js';
import { dbStore } from '../data/store.js';
import { getKnowledgeBase, findBestRoleMatch } from '../data/knowledgeBase.js';

const router = express.Router();

// ==========================================
// 1. RESUME BUILDER CRUD
// ==========================================
router.get('/resumes', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const resumes = await dbStore.getResumesByUser(userId);
    res.json({ success: true, resumes });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to load saved resumes.' });
  }
});

router.post('/resumes', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const {
      title,
      template,
      personal,
      summary,
      skills,
      skillGroups,
      experience,
      education,
      projects,
      certifications,
      languages,
      additionalInfo,
    } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Resume title is required.' });
    }
    const saved = await dbStore.createResumeDraft({
      userId,
      title: title.trim(),
      template: template || 'classic',
      personal: personal || {},
      summary: summary || '',
      skills: Array.isArray(skills) ? skills : [],
      skillGroups: Array.isArray(skillGroups) ? skillGroups : [],
      experience: Array.isArray(experience) ? experience : [],
      education: Array.isArray(education) ? education : [],
      projects: Array.isArray(projects) ? projects : [],
      certifications: Array.isArray(certifications) ? certifications : [],
      languages: Array.isArray(languages) ? languages : [],
      additionalInfo: Array.isArray(additionalInfo) ? additionalInfo : [],
    });
    res.status(201).json({ success: true, resume: saved });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to save resume draft.' });
  }
});

router.delete('/resumes/:id', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const ok = await dbStore.deleteResumeDraft(req.params.id, userId);
    if (!ok) return res.status(404).json({ success: false, message: 'Resume draft not found.' });
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to delete resume draft.' });
  }
});

// ==========================================
// 2. ONLINE ASSESSMENTS & SOFT SKILLS
// ==========================================
router.get('/assessments', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const assessments = await dbStore.getAssessmentsByUser(userId);
    res.json({ success: true, assessments });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to load assessment history.' });
  }
});

router.post('/assessments', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { type = 'technical', domain, score, totalQuestions, weakTopics = [], feedback = '' } = req.body;
    if (!domain || typeof score !== 'number' || !totalQuestions) {
      return res.status(400).json({ success: false, message: 'Invalid assessment submission.' });
    }
    const percentage = Math.round((score / Math.max(totalQuestions, 1)) * 100);
    const saved = await dbStore.createAssessmentResult({
      userId,
      type,
      domain,
      score,
      totalQuestions,
      percentage,
      weakTopics,
      feedback,
    });
    res.status(201).json({ success: true, assessment: saved });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to save assessment result.' });
  }
});

// ==========================================
// 3. PERSONALIZED JOB RECOMMENDATIONS
// ==========================================
router.get('/recommendations/jobs', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const [analyses, assessments] = await Promise.all([
      dbStore.getAnalysesByUser(userId),
      dbStore.getAssessmentsByUser(userId),
    ]);

    const { roles } = getKnowledgeBase();
    const latestScan = analyses[0] || null;

    if (!latestScan) {
      return res.json({
        success: true,
        basedOnScan: null,
        needsScan: true,
        assessmentCount: assessments.length,
        jobs: [],
      });
    }

    // Prefer the top matched roles computed directly during the latest ATS scan
    const scanMatched = Array.isArray(latestScan.matchedRoles) ? latestScan.matchedRoles : [];
    if (scanMatched.length > 0) {
      const roleBySlug = new Map(roles.map((r) => [r.slug, r]));
      const conciseJobs = scanMatched.slice(0, 4).map((m) => {
        const full = roleBySlug.get(m.slug) || {};
        return {
          slug: m.slug,
          title: m.title,
          category: m.category || full.category || 'Technology',
          description: full.description || '',
          matchPct: Math.min(95, Math.max(25, m.matchPct || 50)),
          estimated: true,
          essentialSkills: (m.matchedSkills || full.essentialSkills || []).slice(0, 6),
          missingSkills: (m.missingSkills || []).slice(0, 4),
        };
      });

      return res.json({
        success: true,
        basedOnScan: latestScan.roleTitle,
        needsScan: false,
        assessmentCount: assessments.length,
        jobs: conciseJobs,
      });
    }

    const userSkillsSet = new Set(
      [
        ...(latestScan?.skills?.matched || []),
        ...(latestScan?.skills?.extraInResume || []),
      ].map((s) => s.toLowerCase())
    );

    const scoredRoles = roles
      .filter((r) => (r.essentialSkills || []).length >= 3 && !/all other/i.test(r.title || ''))
      .map((role) => {
        const essential = role.essentialSkills || [];
        let matched = 0;

        for (const s of essential) {
          if (userSkillsSet.has(s.toLowerCase())) matched += 1;
        }

        const matchPct =
          essential.length > 0 && userSkillsSet.size > 0
            ? Math.round((matched / essential.length) * 85)
            : 0;

        const missing = essential.filter((s) => !userSkillsSet.has(s.toLowerCase())).slice(0, 4);

        return {
          slug: role.slug,
          title: role.title,
          category: role.category,
          description: role.description,
          matchPct: Math.min(95, Math.max(25, matchPct)),
          matchedCount: matched,
          demandCount: role.soRespondentCount || 0,
          estimated: true,
          essentialSkills: essential.slice(0, 6),
          missingSkills: missing,
        };
      })
      .filter((r) => r.matchedCount > 0);

    scoredRoles.sort(
      (a, b) =>
        (b.matchedCount * 10 + b.matchPct) - (a.matchedCount * 10 + a.matchPct) ||
        b.matchPct - a.matchPct ||
        b.demandCount - a.demandCount
    );

    res.json({
      success: true,
      basedOnScan: latestScan.roleTitle,
      needsScan: false,
      assessmentCount: assessments.length,
      jobs: scoredRoles.slice(0, 4),
    });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to generate job recommendations.' });
  }
});

// Match job recommendations directly from provided resume text (without requiring a pre-selected role)
router.post('/recommendations/match-resume', protect, async (req, res) => {
  try {
    const resumeText = String(req.body?.resumeText || '').toLowerCase();
    const { roles } = getKnowledgeBase();

    const scoredRoles = roles
      .filter((r) => (r.essentialSkills || []).length >= 3 && !/all other/i.test(r.title || ''))
      .map((role) => {
      const essential = role.essentialSkills || [];
      const optional = role.optionalSkills || [];
      const matched = [];
      const missing = [];

      for (const s of essential) {
        const clean = s.toLowerCase();
        const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const hit =
          resumeText.includes(clean) ||
          new RegExp(`(?:^|\\W)${escaped}(?:$|\\W)`, 'i').test(resumeText);
        if (hit) matched.push(s);
        else missing.push(s);
      }

      let optHits = 0;
      for (const s of optional) {
        if (resumeText.includes(s.toLowerCase())) optHits += 1;
      }

      const rawPct =
        essential.length > 0
          ? Math.round((matched.length / essential.length) * 85 + Math.min(15, optHits * 4))
          : 40;

      return {
        slug: role.slug,
        title: role.title,
        category: role.category,
        description: role.description,
        matchPct: Math.min(98, Math.max(15, rawPct)),
        matchedCount: matched.length,
        totalEssential: essential.length,
        matchedSkills: matched.slice(0, 6),
        missingSkills: missing.slice(0, 4),
        demandCount: role.soRespondentCount || 0,
      };
    });

    scoredRoles.sort(
      (a, b) =>
        (b.matchedCount * 10 + b.matchPct) - (a.matchedCount * 10 + a.matchPct) ||
        b.matchPct - a.matchPct
    );

    res.json({
      success: true,
      jobs: scoredRoles.slice(0, 8),
    });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to match jobs from resume.' });
  }
});

// ==========================================
// 4. AI CAREER ROADMAP & DAILY PROGRESS
// ==========================================
// AI Roadmaps always start completely fresh (no pre-checked skills carried over from Resume Checker).
function buildPhasedRoadmap(roleTitle) {
  const { roles, skillMap, learningMap } = getKnowledgeBase();
  const matchedRole = findBestRoleMatch(roleTitle) || roles[0];

  const essential = matchedRole?.essentialSkills || ['javascript', 'react', 'node.js', 'mongodb', 'git'];
  const optional = matchedRole?.optionalSkills || ['typescript', 'docker', 'amazon web services (aws)', 'jest'];

  const phases = [
    { index: 0, title: 'Core Foundations', subtitle: 'Master the fundamental languages, syntax, and tooling' },
    { index: 1, title: 'Core Stack & Frameworks', subtitle: 'Build full features with primary role technologies' },
    { index: 2, title: 'Production & Scalability', subtitle: 'Testing, containers, cloud deployment & optimization' },
    { index: 3, title: 'Capstone & Interview Prep', subtitle: 'Ship flagship portfolio work and pass technical rounds' },
  ];

  const makeMilestone = (skillKey, phaseIndex, priority) => {
    const info = skillMap.get(skillKey);
    const curated = learningMap.get(skillKey);
    const displayName = curated?.skillName || info?.name || skillKey.replace(/\b\w/g, (c) => c.toUpperCase());

    return {
      id: crypto.randomBytes(6).toString('hex'),
      phaseIndex,
      title: displayName,
      priority,
      estimatedHours: curated?.estimatedHours || (priority === 'Essential' ? 12 : 8),
      status: 'todo',
      topics: curated?.topics || [
        `${displayName} Core Concepts`,
        'Real-world Patterns',
        'Debugging & Best Practices',
      ],
      projectIdea:
        curated?.projectIdea ||
        (info?.description
          ? `${info.description.slice(0, 130)} Build a focused mini-project applying ${displayName}.`
          : `Implement a practical module demonstrating ${displayName} and document results.`),
      docsUrl:
        curated?.docsUrl ||
        `https://www.google.com/search?q=${encodeURIComponent(displayName + ' official documentation')}`,
      isCustom: false,
      completedAt: null,
    };
  };

  const milestones = [];

  // Phase 0: First half of essential skills
  const splitIdx = Math.max(2, Math.ceil(essential.length * 0.45));
  essential.slice(0, splitIdx).forEach((k) => {
    milestones.push(makeMilestone(k, 0, 'Essential'));
  });

  // Phase 1: Second half of essential skills
  essential.slice(splitIdx).forEach((k) => {
    milestones.push(makeMilestone(k, 1, 'Essential'));
  });

  // Phase 2: Optional / production scale skills
  optional.slice(0, 5).forEach((k) => {
    milestones.push(makeMilestone(k, 2, 'High Demand'));
  });

  // Phase 3: Capstone & Interview Readiness milestones
  milestones.push(
    {
      id: crypto.randomBytes(6).toString('hex'),
      phaseIndex: 3,
      title: `Flagship ${matchedRole?.title || roleTitle} Portfolio Project`,
      priority: 'Capstone',
      estimatedHours: 20,
      status: 'todo',
      topics: ['End-to-End Architecture', 'Live Deployment', 'Metrics & README Case Study'],
      projectIdea: `Build, deploy, and benchmark a production-grade project tailored for ${roleTitle}.`,
      docsUrl: '',
      isCustom: false,
    },
    {
      id: crypto.randomBytes(6).toString('hex'),
      phaseIndex: 3,
      title: 'ATS Resume Optimization & Mock Interviews',
      priority: 'Career Ready',
      estimatedHours: 8,
      status: 'todo',
      topics: ['STAR Behavioral Stories', 'System Design / Role Q&A', 'ATS Score >= 80%'],
      projectIdea: 'Run your updated resume through the Resume Checker until you clear 80%+ match.',
      docsUrl: '',
      isCustom: false,
    }
  );

  return {
    roleSlug: matchedRole?.slug || roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    roleTitle: matchedRole?.title || roleTitle,
    category: matchedRole?.category || 'Technology',
    description:
      matchedRole?.description ||
      `Structured learning and career execution roadmap for becoming a ${roleTitle}.`,
    phases,
    milestones,
    dailyLogs: [],
    streak: 0,
    totalHours: 0,
    lastCheckInDate: null,
  };
}

function computeUpdatedStreak(prevStreak, lastDateStr, newDateStr) {
  if (!lastDateStr) return 1;
  if (lastDateStr === newDateStr) return Math.max(1, prevStreak || 1);

  const prev = new Date(lastDateStr + 'T00:00:00Z');
  const next = new Date(newDateStr + 'T00:00:00Z');
  const diffDays = Math.round((next - prev) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) return (prevStreak || 0) + 1;
  if (diffDays > 1) return 1;
  return Math.max(1, prevStreak || 1);
}

router.get('/roadmaps', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const roadmaps = await dbStore.getRoadmapsByUser(userId);
    res.json({ success: true, roadmaps });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to load career roadmaps.' });
  }
});

router.post('/roadmaps', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { roleTitle } = req.body;
    if (!roleTitle || !roleTitle.trim()) {
      return res.status(400).json({ success: false, message: 'Please choose what role you want to become.' });
    }

    const generated = buildPhasedRoadmap(roleTitle.trim());
    const saved = await dbStore.createRoadmap({
      userId,
      ...generated,
    });

    res.status(201).json({ success: true, roadmap: saved });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to generate AI career roadmap.' });
  }
});

router.patch('/roadmaps/:id/milestone', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { milestoneId, status, newMilestone } = req.body;

    const updated = await dbStore.updateRoadmap(req.params.id, userId, (current) => {
      const milestones = [...(current.milestones || [])];

      if (newMilestone && newMilestone.title) {
        milestones.push({
          id: crypto.randomBytes(6).toString('hex'),
          phaseIndex: Number(newMilestone.phaseIndex ?? 1),
          title: newMilestone.title.trim(),
          priority: newMilestone.priority || 'Custom Goal',
          estimatedHours: Number(newMilestone.estimatedHours || 6),
          status: 'todo',
          topics: newMilestone.topics || ['Self-paced Milestone'],
          projectIdea: newMilestone.projectIdea || 'Apply this skill in a practical exercise.',
          docsUrl: '',
          isCustom: true,
        });
        return { milestones };
      }

      const nextMilestones = milestones.map((m) => {
        if (m.id !== milestoneId) return m;
        return {
          ...m,
          status: status || m.status,
          completedAt: status === 'done' ? new Date().toISOString() : null,
        };
      });
      return { milestones: nextMilestones };
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Roadmap not found.' });
    }
    res.json({ success: true, roadmap: updated });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to update roadmap milestone.' });
  }
});

router.post('/roadmaps/:id/checkin', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { summary = '', hours = 1, mood = 'Focused', milestoneId, markDone = false, date } = req.body;

    const todayStr = date || new Date().toISOString().slice(0, 10);
    const parsedHours = Math.max(0.5, Math.min(16, Number(hours) || 1));
    const cleanSummary = String(summary || '').trim() || `Logged ${parsedHours}h daily study check-in`;

    const updated = await dbStore.updateRoadmap(req.params.id, userId, (current) => {
      let milestoneTitle = '';
      const nextMilestones = (current.milestones || []).map((m) => {
        if (m.id === milestoneId) {
          milestoneTitle = m.title;
          const nextStatus = markDone ? 'done' : m.status === 'todo' ? 'in-progress' : m.status;
          return {
            ...m,
            status: nextStatus,
            completedAt: nextStatus === 'done' ? new Date().toISOString() : m.completedAt,
          };
        }
        return m;
      });

      const logEntry = {
        id: crypto.randomBytes(6).toString('hex'),
        date: todayStr,
        summary: cleanSummary,
        hours: parsedHours,
        mood,
        milestoneTitle,
        createdAt: new Date().toISOString(),
      };

      const nextStreak = computeUpdatedStreak(current.streak, current.lastCheckInDate, todayStr);
      const nextTotalHours = Math.round(((current.totalHours || 0) + parsedHours) * 10) / 10;

      return {
        milestones: nextMilestones,
        dailyLogs: [logEntry, ...(current.dailyLogs || [])].slice(0, 60),
        streak: nextStreak,
        totalHours: nextTotalHours,
        lastCheckInDate: todayStr,
      };
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Roadmap not found.' });
    }
    res.status(201).json({ success: true, roadmap: updated });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to log daily check-in.' });
  }
});

router.post('/roadmaps/:id/reset', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const updated = await dbStore.updateRoadmap(req.params.id, userId, (current) => ({
      milestones: (current.milestones || []).map((m) => ({
        ...m,
        status: 'todo',
        completedAt: null,
      })),
      dailyLogs: [],
      streak: 0,
      totalHours: 0,
      lastCheckInDate: null,
    }));
    if (!updated) return res.status(404).json({ success: false, message: 'Roadmap not found.' });
    res.json({ success: true, roadmap: updated });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to reset roadmap progress.' });
  }
});

router.delete('/roadmaps/:id', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const ok = await dbStore.deleteRoadmap(req.params.id, userId);
    if (!ok) return res.status(404).json({ success: false, message: 'Roadmap not found.' });
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to delete roadmap.' });
  }
});

// ==========================================
// 5. AI CAREER CHATBOT (Real-Time Grounded, Zero Markdown Asterisks)
// ==========================================
function cleanPlainFormatting(text = '') {
  return String(text)
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^\s*[-*]\s+/gm, '• ')
    .replace(/\*/g, '')
    .trim();
}

function findMentionedSkill(text, skills, learningMap) {
  const low = text.toLowerCase();
  for (const [key, res] of learningMap.entries()) {
    if (low.includes(key) || low.includes(res.skillName.toLowerCase())) {
      return { key, res, info: skills.find((s) => s.key === key) };
    }
  }
  const topMatches = skills
    .slice(0, 120)
    .filter((s) => s.name.length >= 3 && new RegExp(`(?:^|\\W)${s.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|\\W)`, 'i').test(low));
  if (topMatches.length > 0) {
    return { key: topMatches[0].key, res: learningMap.get(topMatches[0].key), info: topMatches[0] };
  }
  return null;
}

const OUT_OF_SCOPE_REPLY =
  "Sorry, I don't have access or right to answer this. I can only help with Campus2Career topics such as your ATS score, resume building, career roadmaps, DSA practice, courses, certifications, soft skills, and interview preparation.";

const IN_SCOPE_REGEX =
  /\b(ats|resume|cv|score|scan|checker|builder|pdf|skill|skills|gap|roadmap|streak|progress|milestone|role|job|career|placement|campus|interview|hr|soft|communication|leadership|teamwork|aptitude|quiz|test|assessment|course|courses|cert|certificate|certification|dsa|leetcode|algorithm|array|tree|graph|dp|dynamic programming|linked list|stack|queue|heap|trie|binary search|coding|programming|developer|engineer|fullstack|full-stack|frontend|backend|mern|python|django|fastapi|flask|java|spring|php|laravel|react|node|express|mongodb|sql|mysql|postgres|docker|kubernetes|aws|cloud|devops|cyber|ai|ml|data|analytics|hello|hi|hey|help|thanks|thank you|campus2career|summary|bullet|grammar|portfolio|github|linkedin|project|fresher|salary|internship|learn|study|improve|missing|today|plan|prepare)\b/i;

function isOutOfScopeMessage(text) {
  const cleaned = String(text || '').trim();
  if (!cleaned) return true;
  return !IN_SCOPE_REGEX.test(cleaned);
}

function buildGroundedChatReply(userMessage, { user, latestScan, assessments, roadmaps }) {
  const msg = userMessage.toLowerCase().trim();
  const { skills, learningMap } = getKnowledgeBase();
  const activeRoadmap = roadmaps[0] || null;
  const firstName = user?.name?.split(' ')[0] || 'there';

  const matchedRole = findBestRoleMatch(userMessage);
  const mentionedSkill = findMentionedSkill(userMessage, skills, learningMap);

  if (isOutOfScopeMessage(userMessage, matchedRole, mentionedSkill)) {
    return OUT_OF_SCOPE_REPLY;
  }

  // Greeting shortcut
  if (/^(hi|hello|hey|good morning|good evening)\b/i.test(msg) && msg.split(/\s+/).length <= 4) {
    return `Hi ${firstName}! Ask me about your ATS score, resume tips, career roadmap, DSA practice, courses, or any tech role.`;
  }

  // 1. Live Roadmap / Streak / Daily Progress questions
  if (msg.includes('streak') || msg.includes('roadmap') || msg.includes('progress') || msg.includes('today')) {
    if (activeRoadmap) {
      const milestones = activeRoadmap.milestones || [];
      const doneCount = milestones.filter((m) => m.status === 'done').length;
      const nextTodo = milestones.filter((m) => m.status !== 'done').slice(0, 3).map((m) => m.title);
      return cleanPlainFormatting(
        `Live Roadmap Status (${activeRoadmap.roleTitle}):\n` +
        `• Mastery: ${doneCount} of ${milestones.length} milestones completed\n` +
        `• Current Streak: ${activeRoadmap.streak || 0} day(s) (${activeRoadmap.totalHours || 0} total hours logged)\n` +
        (nextTodo.length > 0
          ? `• Recommended next skills to study: ${nextTodo.join(', ')}\n`
          : `• All milestones in this roadmap are complete!\n`) +
        `\nOpen AI Roadmap to log today’s check-in.`
      );
    }
    if (latestScan?.skills?.missing?.length) {
      const topMissing = latestScan.skills.missing.slice(0, 3);
      return cleanPlainFormatting(
        `You don’t have an active AI Career Roadmap saved yet.\n` +
        `Based on your latest ATS scan for ${latestScan.roleTitle}, start a roadmap focusing on: ${topMissing.join(', ')}.\n\n` +
        `Click AI Roadmap in the top navigation to generate your 4-phase plan and start tracking daily streaks.`
      );
    }
    return `You haven’t created an AI Career Roadmap yet. Open AI Roadmap in the top navigation, choose what role you want to become, and I will track your skills and daily progress in real time.`;
  }

  // 2. Live ATS Score / Resume Analysis questions
  if (msg.includes('ats') || msg.includes('score') || msg.includes('resume') || msg.includes('missing') || msg.includes('improve')) {
    if (latestScan) {
      const matched = (latestScan.skills?.matched || []).slice(0, 6);
      const missing = (latestScan.skills?.missing || []).slice(0, 6);
      const topRec = latestScan.recommendations?.[0]?.title;
      return cleanPlainFormatting(
        `Your latest ATS scan for ${latestScan.roleTitle} scored ${latestScan.overallScore}/100 (${latestScan.verdict?.title || 'Analyzed'}):\n\n` +
        `• Matched Skills (${latestScan.skills?.matched?.length || 0}): ${matched.join(', ') || 'None detected yet'}\n` +
        (missing.length > 0
          ? `• Missing High-Priority Skills: ${missing.join(', ')}\n`
          : `• Missing Skills: None flagged for this scan\n`) +
        (topRec ? `• Priority Action: ${topRec}\n` : '') +
        `• Pillar Scores — Skills: ${latestScan.metrics?.skillScore ?? 0}%, Keywords: ${latestScan.metrics?.keywordScore ?? 0}%, Structure: ${latestScan.metrics?.formattingScore ?? 0}%`
      );
    }
    return cleanPlainFormatting(
      `No ATS scan is saved on your account yet.\n\n` +
      `To get an accurate score:\n` +
      `1. Open Resume Checker and upload your PDF/DOCX (or paste resume text).\n` +
      `2. Enter your target role title (job description is optional).\n` +
      `3. Use clear headers (Summary, Skills, Experience, Education) and quantify achievements with numbers.`
    );
  }

  // 3. Specific Skill Inquiry (verified against skills.json & learning_resources.json)
  if (mentionedSkill && (msg.includes('how') || msg.includes('learn') || msg.includes('what is') || msg.includes('about') || msg.includes('project') || msg.includes('study'))) {
    const { res, info } = mentionedSkill;
    if (res) {
      return cleanPlainFormatting(
        `${res.skillName} (${res.priority}, ~${res.estimatedHours} hours):\n\n` +
        `• Core Topics: ${res.topics.join(', ')}\n` +
        `• Recommended Project: ${res.projectIdea}\n` +
        `• Official Docs: ${res.docsUrl}`
      );
    }
    if (info) {
      return cleanPlainFormatting(
        `${info.name} (Category: ${info.category}):\n\n` +
        (info.description ? `${info.description}\n\n` : '') +
        `Mentioned in ${info.soMentions ? info.soMentions.toLocaleString() + ' developer profiles' : 'industry benchmarks'}. You can add ${info.name} as a milestone in AI Roadmap.`
      );
    }
  }

  // 4. Specific Role Inquiry (verified against 157 roles)
  if (matchedRole && (msg.includes('role') || msg.includes('become') || msg.includes('need') || msg.includes('skill') || msg.includes('job') || msg.includes('career'))) {
    const essential = (matchedRole.essentialSkills || []).slice(0, 8).join(', ');
    const optional = (matchedRole.optionalSkills || []).slice(0, 5).join(', ');
    return cleanPlainFormatting(
      `${matchedRole.title} (${matchedRole.category}):\n\n` +
      `${matchedRole.description}\n\n` +
      `• Essential Skills: ${essential || 'Core software engineering'}\n` +
      (optional ? `• Bonus Skills: ${optional}\n` : '') +
      `\nTip: Select "${matchedRole.title}" inside AI Roadmap for a step-by-step daily plan.`
    );
  }

  // 5. Assessments / Quizzes Inquiry
  if (msg.includes('quiz') || msg.includes('test') || msg.includes('assessment')) {
    if (assessments.length > 0) {
      const latest = assessments[0];
      const weak = (latest.weakTopics || []).slice(0, 4);
      return cleanPlainFormatting(
        `Your latest assessment (${latest.domain}): ${latest.percentage}% (${latest.score}/${latest.totalQuestions} correct).\n` +
        (weak.length > 0 ? `• Topics to review: ${weak.join(', ')}\n` : `• Great accuracy across all tested topics!\n`) +
        `\nOpen Course Assessment or Soft Skills from Services for full 40–60 question practice sets.`
      );
    }
    return `You haven’t submitted any assessments yet. Visit Online Assessment (60 questions per role) or Soft Skills (40 questions per topic) under Services to test your readiness.`;
  }

  // 6. Soft Skills / Interview Prep
  if (msg.includes('soft') || msg.includes('interview') || msg.includes('communication') || msg.includes('hr') || msg.includes('star')) {
    return cleanPlainFormatting(
      `Interview & Soft Skills Guidance:\n\n` +
      `• STAR Framework: Structure behavioral answers as Situation, Task, Action, and measurable Result.\n` +
      `• 60-Second Project Pitch: State the user problem, your specific technical decisions, and one quantified impact.\n` +
      `• Practice Sets: Open Soft Skills under Services to practice 40 scenarios each across Communication, Leadership, Group Discussion, and Conflict Resolution.`
    );
  }

  // 7. Clear out-of-scope / fallback refusal
  return OUT_OF_SCOPE_REPLY;
}

router.post('/chat', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const { message, history: chatHistory = [] } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Message is required.' });
    }

    const [analyses, assessments, roadmaps] = await Promise.all([
      dbStore.getAnalysesByUser(userId),
      dbStore.getAssessmentsByUser(userId),
      dbStore.getRoadmapsByUser(userId),
    ]);
    const latestScan = analyses[0] || null;
    const activeRoadmap = roadmaps[0] || null;
    const { skills, learningMap } = getKnowledgeBase();
    const matchedRoleEarly = findBestRoleMatch(message);
    const mentionedSkillEarly = findMentionedSkill(message, skills, learningMap);

    // Hard server-side guard: never answer off-topic queries (e.g., physics laws, trivia, recipes)
    if (isOutOfScopeMessage(message, matchedRoleEarly, mentionedSkillEarly)) {
      return res.json({
        success: true,
        reply: OUT_OF_SCOPE_REPLY,
        engine: 'scope-guard',
      });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const matchedRole = matchedRoleEarly;
        const scanContext = latestScan
          ? `Latest ATS Scan: ${latestScan.roleTitle}, Score ${latestScan.overallScore}/100, Matched: ${(latestScan.skills?.matched || []).join(', ')}, Missing: ${(latestScan.skills?.missing || []).join(', ')}.`
          : 'No ATS scan run yet.';
        const roadmapContext = activeRoadmap
          ? `Active Roadmap: ${activeRoadmap.roleTitle}, Streak: ${activeRoadmap.streak || 0} days, Hours: ${activeRoadmap.totalHours || 0}, Completed: ${(activeRoadmap.milestones || []).filter((m) => m.status === 'done').length}/${(activeRoadmap.milestones || []).length}.`
          : 'No active roadmap yet.';
        const roleContext = matchedRole
          ? `Role Benchmark (${matchedRole.title}): Essential skills = ${(matchedRole.essentialSkills || []).join(', ')}; Optional = ${(matchedRole.optionalSkills || []).join(', ')}.`
          : '';

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text:
                        `You are a strict, clear Career Guidance Assistant inside Campus2Career Career Studio.\n` +
                        `RULES:\n` +
                        `1. You ONLY answer questions about Campus2Career, ATS resume screening, resume building, tech skills, career roadmaps, DSA practice, courses, certifications, soft skills, and job interviews.\n` +
                        `2. If the user asks ANYTHING outside these topics (science laws like Newton's laws, history, sports, movies, cooking, general trivia, etc.), reply EXACTLY: "${OUT_OF_SCOPE_REPLY}"\n` +
                        `3. NEVER invent scores, streaks, statistics, or user history not present in Verified Context.\n` +
                        `4. NEVER use markdown asterisks (* or **) anywhere in your reply. Use plain text and clean bullet symbols (•) only.\n` +
                        `5. Keep answers clear, well-structured, and under 130 words.\n\n` +
                        `Verified Context:\nUser: ${req.user.name}\n${scanContext}\n${roadmapContext}\n${roleContext}\n` +
                        `Recent conversation: ${JSON.stringify(chatHistory.slice(-4))}\n` +
                        `User question: ${message}`,
                    },
                  ],
                },
              ],
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return res.json({
              success: true,
              reply: cleanPlainFormatting(reply),
              engine: 'gemini',
            });
          }
        }
      } catch {
        // Fallback smoothly to deterministic grounded advisor
      }
    }

    const reply = buildGroundedChatReply(message, {
      user: req.user,
      latestScan,
      assessments,
      roadmaps,
    });
    res.json({ success: true, reply: cleanPlainFormatting(reply), engine: 'grounded-career-advisor' });
  } catch {
    res.status(500).json({ success: false, message: 'Chatbot failed to respond.' });
  }
});

// ==========================================
// 7. AI RESUME BUILDER ASSISTANT
// ==========================================
const SUMMARY_ANGLES = [
  'Architecture & Scalability',
  'End-to-End Product Delivery',
  'Performance & Optimization',
  'API & System Reliability',
  'Full-Stack & UI Craft',
  'Security & Production Readiness',
  'Agile Collaboration & Code Quality',
  'Analytical Problem Solving',
];

function buildFallbackResumeSummary({ personal = {}, variation = 0, previousSummaries = [] }) {
  const headline = (personal.headline || 'Software Developer').trim();
  const aiSkillGroups = buildFallbackSkillGroups(headline);
  const perGroup = aiSkillGroups.map((g) =>
    String(g.items || '').split(',').map((s) => s.trim()).filter(Boolean)
  );
  // Interleave skills across categories (e.g. Front End + Back End + DB + Languages) so core stack leads
  const interleaved = [];
  const maxLen = Math.max(0, ...perGroup.map((arr) => arr.length));
  for (let col = 0; col < maxLen; col++) {
    for (let row = 0; row < perGroup.length; row++) {
      if (perGroup[row][col]) interleaved.push(perGroup[row][col]);
    }
  }
  const uniqueSkills = [...new Set(interleaved)];

  const stackA = uniqueSkills.slice(0, 4).join(', ') || 'modern full-stack technologies';
  const stackB = [...uniqueSkills.slice(1, 5), ...uniqueSkills.slice(6, 7)].filter(Boolean).join(', ') || stackA;
  const stackC = [...uniqueSkills.slice(0, 2), ...uniqueSkills.slice(4, 7)].filter(Boolean).join(', ') || stackA;
  const stackD = uniqueSkills.slice(2, 6).join(', ') || stackA;

  const openers = [
    `Results-driven ${headline} specializing in building scalable, production-grade applications with ${stackA}.`,
    `Execution-focused ${headline} experienced in designing responsive user interfaces and reliable backends powered by ${stackB}.`,
    `Architecture-minded ${headline} skilled in transforming product requirements into clean, high-performance solutions using ${stackC}.`,
    `Product-oriented ${headline} dedicated to engineering maintainable full-lifecycle systems across ${stackD}.`,
    `Performance-focused ${headline} adept at delivering fast, secure, and accessible software with ${stackA}.`,
    `Adaptable ${headline} committed to writing clean modular code and shipping dependable features built on ${stackB}.`,
  ];

  const middles = [
    `Experienced in structuring RESTful APIs, responsive component architectures, and efficient database schemas.`,
    `Adept at streamlining end-to-end data flows, optimizing query latency, and enforcing clean API contracts.`,
    `Skilled in state management, authentication security, and seamless frontend-to-backend integration.`,
    `Focused on modular UI engineering, fault-tolerant service design, and automated testing workflows.`,
    `Proficient in cloud-ready deployment pipelines, version control discipline, and cross-browser performance.`,
  ];

  const closers = [
    `Driven by clean code standards, scalability, and measurable user impact.`,
    `Committed to rapid iteration, reliability, and shipping production-ready software.`,
    `Brings strong analytical debugging and collaborative engineering ownership to every release.`,
    `Passionate about turning complex technical challenges into intuitive digital experiences.`,
    `Focused on long-term maintainability, speed, and high engineering rigor.`,
  ];

  const prevSet = new Set((previousSummaries || []).map((s) => String(s || '').trim()));
  const base = Math.abs(Number(variation) || 0);
  const total = openers.length * middles.length * closers.length;

  for (let step = 0; step < total; step++) {
    const idx = base + step;
    const o = idx % openers.length;
    const m = (idx + Math.floor(idx / openers.length)) % middles.length;
    const c = (idx * 2 + Math.floor(idx / (openers.length * middles.length))) % closers.length;
    const candidate = `${openers[o]} ${middles[m]} ${closers[c]}`;
    if (!prevSet.has(candidate)) {
      return candidate;
    }
  }

  return `${openers[base % openers.length]} ${middles[(base + 1) % middles.length]} ${closers[(base + 2) % closers.length]}`;
}

function buildFallbackSkillGroups(headline = '') {
  const h = headline.toLowerCase();
  if (/\bmern\b/.test(h)) {
    return [
      { category: 'Programming Languages', items: 'JavaScript (ES6+), TypeScript, HTML5, CSS3' },
      { category: 'Front End', items: 'React.js, Redux Toolkit, Tailwind CSS, Next.js' },
      { category: 'Back End', items: 'Node.js, Express.js, REST APIs, JWT Auth' },
      { category: 'Databases & Tools', items: 'MongoDB, Mongoose, Redis, Docker, Git' },
    ];
  }
  if (/(php|laravel)/.test(h)) {
    return [
      { category: 'Programming Languages', items: 'PHP 8+, JavaScript, SQL, HTML5, CSS3' },
      { category: 'Backend & Frameworks', items: 'Laravel, Symfony, Composer, REST APIs' },
      { category: 'Front End', items: 'Blade, Vue.js / React.js, Tailwind CSS' },
      { category: 'Databases & Servers', items: 'MySQL, PostgreSQL, Redis, Apache / Nginx, Git' },
    ];
  }
  if (/(python).*(full|web|django|flask|fastapi)|(full).*(python)/.test(h)) {
    return [
      { category: 'Programming Languages', items: 'Python, JavaScript, TypeScript, SQL' },
      { category: 'Python Backend', items: 'Django, FastAPI, Flask, REST APIs' },
      { category: 'Front End', items: 'React.js, HTML5, CSS3, Tailwind CSS' },
      { category: 'Databases & DevOps', items: 'PostgreSQL, MySQL, Redis, Docker, Git' },
    ];
  }
  if (/(java|spring)/.test(h)) {
    return [
      { category: 'Programming Languages', items: 'Java, JavaScript, TypeScript, SQL' },
      { category: 'Backend & Frameworks', items: 'Spring Boot, Hibernate / JPA, Microservices' },
      { category: 'Front End', items: 'React.js / Angular, HTML5, CSS3' },
      { category: 'Databases & Tools', items: 'MySQL, PostgreSQL, Docker, Maven, Git' },
    ];
  }

  const matched = findBestRoleMatch(headline || 'Full Stack Developer');
  const essential = (matched?.essentialSkills || []).slice(0, 12);
  const optional = (matched?.optionalSkills || []).slice(0, 8);
  const all = [...new Set([...essential, ...optional])];

  if (!all.length) {
    return [
      { category: 'Programming Languages', items: 'JavaScript, Python, SQL' },
      { category: 'Frameworks & Libraries', items: 'React.js, Node.js, Express.js, Tailwind CSS' },
      { category: 'Databases & Cloud', items: 'MongoDB, PostgreSQL, Docker, Git' },
    ];
  }

  const langs = all.filter((s) => /^(python|javascript|typescript|java|c\+\+|c#|c|go|rust|sql|html|css)/i.test(s));
  const dataDb = all.filter((s) => /(sql|mongo|postgres|redis|mysql|firebase|pandas|numpy|spark|kafka|snowflake|bigquery)/i.test(s));
  const cloudTools = all.filter((s) => /(aws|azure|gcp|docker|kubernetes|git|linux|ci\/cd|terraform|jenkins|jira|figma)/i.test(s));
  const core = all.filter((s) => !langs.includes(s) && !dataDb.includes(s) && !cloudTools.includes(s));

  const groups = [];
  if (langs.length) groups.push({ category: 'Programming & Core', items: langs.join(', ') });
  if (core.length) groups.push({ category: 'Frameworks & Domain Skills', items: core.slice(0, 7).join(', ') });
  if (dataDb.length) groups.push({ category: 'Databases & Data', items: dataDb.join(', ') });
  if (cloudTools.length) groups.push({ category: 'Cloud & Developer Tools', items: cloudTools.join(', ') });
  return groups.length ? groups : [{ category: 'Core Technical Skills', items: all.slice(0, 10).join(', ') }];
}

function buildFallbackBullets({ itemType = 'project', title = '', tech = '', draftText = '' }) {
  const existing = String(draftText || '')
    .split('\n')
    .map((l) => l.replace(/^\s*[•\-*]\s*/, '').trim())
    .filter(Boolean);

  if (existing.length > 0) {
    const verbs = ['Engineered', 'Architected', 'Implemented', 'Optimized'];
    return existing
      .map((line, i) => {
        const startsWithVerb = /^[A-Z][a-z]+ed\b/.test(line);
        const body = startsWithVerb ? line : `${verbs[i % verbs.length]} ${line.charAt(0).toLowerCase()}${line.slice(1)}`;
        return body.endsWith('.') ? body : `${body}.`;
      })
      .join('\n');
  }

  const label = title || (itemType === 'certification' ? 'this specialization' : 'the application');
  const techNote = tech ? ` leveraging ${tech}` : '';
  if (itemType === 'certification') {
    return [
      `Completed structured coursework and hands-on assessments covering ${label}${techNote}.`,
      `Applied core architectural patterns and best practices in practical capstone implementations.`,
    ].join('\n');
  }
  if (itemType === 'experience') {
    return [
      `Designed and delivered production features for ${label}${techNote}, improving workflow reliability.`,
      `Collaborated across code reviews, API integration, and performance tuning to meet milestone deadlines.`,
    ].join('\n');
  }
  return [
    `Engineered ${label}${techNote} with a modular architecture and responsive user interface.`,
    `Implemented clean validation, error handling, and optimized data flows for fast real-time execution.`,
  ].join('\n');
}

router.post('/resumes/ai-assist', protect, async (req, res) => {
  try {
    const { action = 'summary', payload = {} } = req.body;
    const geminiKey = process.env.GEMINI_API_KEY;
    const targetRole = (payload.personal?.headline || payload.headline || 'Software Developer').trim();
    const matchedRole = findBestRoleMatch(targetRole);
    const benchmarkSkills = [...(matchedRole?.essentialSkills || []), ...(matchedRole?.optionalSkills || [])].slice(0, 10);

    if (geminiKey) {
      try {
        let prompt = '';
        let temp = 0.8;

        if (action === 'summary') {
          const variation = Number(payload.variation || 0);
          const angle = SUMMARY_ANGLES[variation % SUMMARY_ANGLES.length];
          const prevList = (payload.previousSummaries || [])
            .slice(-4)
            .map((s, idx) => `${idx + 1}) ${s}`)
            .join('\n');

          temp = 1.0;
          const aiRoleSkillStr = buildFallbackSkillGroups(targetRole)
            .flatMap((g) => String(g.items || '').split(',').map((s) => s.trim()))
            .filter(Boolean)
            .slice(0, 10)
            .join(', ');
          prompt =
            `Write ONE brand-new, ATS-optimized 2 to 3 sentence professional resume Summary tailored STRICTLY ONLY to the Target Role: "${targetRole}".\n` +
            `AI Target Role Skills to highlight: ${aiRoleSkillStr || benchmarkSkills.join(', ') || targetRole}\n` +
            `Emphasis Angle for Variation #${variation + 1}: ${angle}\n` +
            `STRICT RULES:\n` +
            `- Base the summary STRICTLY on the Target Role ("${targetRole}") and its AI-matched technical skills above.\n` +
            `- Do NOT include college/university names, degrees, CGPA, personal project titles, dates, hobbies, or unrelated skills.\n` +
            `- Plain text ONLY (no markdown asterisks, no bullet points, no fluff clichés).\n` +
            `- Keep it between 42 and 60 words.\n` +
            (prevList
              ? `- MANDATORY: Generate completely different phrasing, opening structure, and sentence cadence — NEVER repeat or paraphrase these prior versions:\n${prevList}`
              : '');
        } else if (action === 'bullets') {
          temp = 0.75;
          prompt =
            `Rewrite or generate 2 to 3 strong, ATS-friendly resume bullet points (one per line, plain text, NO markdown asterisks or dashes at the start).\n` +
            `Target Role: ${targetRole}\n` +
            `Type: ${payload.itemType || 'project'}\n` +
            `Title: ${payload.title || ''}\n` +
            `Tech Stack: ${payload.tech || ''}\n` +
            `Rough Draft Notes: ${payload.draftText || 'None provided'}\n` +
            `Start each line with a strong past-tense action verb, align phrasing with "${targetRole}", stay truthful without inventing fake metrics if none were given, and keep each line under 24 words.`;
        } else if (action === 'skills') {
          temp = 0.5;
          prompt =
            `Return a JSON array of 4 to 6 clean categorized skill rows tailored to the target role "${targetRole}".\n` +
            `Reference benchmark skills: ${benchmarkSkills.join(', ')}\n` +
            `Exact JSON format: [{"category":"Programming Languages","items":"Python, JavaScript"},{"category":"Frameworks","items":"React.js, Node.js"}]\n` +
            `Output ONLY valid JSON array, no markdown fences or extra text.`;
        } else if (action === 'buildAll') {
          temp = 0.85;
          prompt =
            `Return ONLY valid JSON with keys "summary" (string, 2-3 sentences strictly focused on Target Role "${targetRole}", 45-58 words, no degrees/project names) and "skillGroups" (array of 4 objects with "category" and "items" strings tailored for "${targetRole}"). Reference skills: ${benchmarkSkills.join(', ')}.`;
        }

        if (prompt) {
          const geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: {
                  temperature: temp,
                  topP: 0.95,
                },
              }),
            }
          );

          if (geminiRes.ok) {
            const data = await geminiRes.json();
            const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
            if (raw) {
              if (action === 'buildAll') {
                const jsonMatch = raw.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                  const parsed = JSON.parse(jsonMatch[0]);
                  if (parsed?.summary && Array.isArray(parsed?.skillGroups)) {
                    return res.json({
                      success: true,
                      summary: cleanPlainFormatting(parsed.summary),
                      skillGroups: parsed.skillGroups,
                      engine: 'gemini',
                    });
                  }
                }
              } else if (action === 'skills') {
                const jsonMatch = raw.match(/\[[\s\S]*\]/);
                if (jsonMatch) {
                  const parsed = JSON.parse(jsonMatch[0]);
                  if (Array.isArray(parsed) && parsed.length > 0) {
                    return res.json({ success: true, skillGroups: parsed, engine: 'gemini' });
                  }
                }
              } else {
                const cleaned = cleanPlainFormatting(raw)
                  .split('\n')
                  .map((l) => l.replace(/^\s*[•\-*]\s*/, '').trim())
                  .filter(Boolean)
                  .join(action === 'bullets' ? '\n' : ' ');
                return res.json({ success: true, text: cleaned, engine: 'gemini' });
              }
            }
          }
        }
      } catch {
        // Fallback smoothly to role-grounded synthesis
      }
    }

    if (action === 'buildAll') {
      return res.json({
        success: true,
        summary: buildFallbackResumeSummary(payload),
        skillGroups: buildFallbackSkillGroups(targetRole),
        engine: 'role-benchmark',
      });
    }
    if (action === 'skills') {
      return res.json({
        success: true,
        skillGroups: buildFallbackSkillGroups(targetRole),
        engine: 'role-benchmark',
      });
    }
    if (action === 'bullets') {
      return res.json({
        success: true,
        text: buildFallbackBullets(payload),
        engine: 'role-benchmark',
      });
    }
    return res.json({
      success: true,
      text: buildFallbackResumeSummary(payload),
      engine: 'role-benchmark',
    });
  } catch {
    res.status(500).json({ success: false, message: 'AI resume assist failed.' });
  }
});

// ==========================================
// 6. CONTACT & USER FEEDBACK (MongoDB Atlas ONLY)
// ==========================================
router.post('/feedback', protect, async (req, res) => {
  try {
    const name = String(req.body?.name || req.user?.name || '').trim();
    const email = String(req.body?.email || req.user?.email || '').trim().toLowerCase();
    const topic = String(req.body?.topic || 'General Feedback').trim();
    const message = String(req.body?.message || '').trim();

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.',
      });
    }

    if (!isMongoConnected()) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB Atlas is currently disconnected. Feedback could not be saved.',
      });
    }

    const saved = await Feedback.create({
      userId: req.user._id || req.user.id || null,
      name,
      email,
      topic,
      message,
    });

    return res.status(201).json({
      success: true,
      feedback: {
        id: saved._id,
        name: saved.name,
        email: saved.email,
        topic: saved.topic,
        message: saved.message,
        createdAt: saved.createdAt,
      },
    });
  } catch (err) {
    console.error('Feedback save error:', err);
    return res.status(500).json({
      success: false,
      message: 'Failed to save feedback to MongoDB Atlas.',
    });
  }
});

export default router;
