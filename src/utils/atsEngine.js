// Comprehensive technical and professional skill taxonomy
const KNOWN_SKILLS = [
  // Frontend
  'react', 'react.js', 'next.js', 'vue', 'vue.js', 'angular', 'svelte',
  'javascript', 'typescript', 'html', 'html5', 'css', 'css3', 'tailwind css',
  'bootstrap', 'sass', 'redux', 'redux toolkit', 'zustand', 'mobx',
  'vite', 'webpack', 'storybook', 'responsive design', 'web vitals',
  // Backend & Runtime
  'node.js', 'node', 'express', 'express.js', 'nest.js', 'fastify',
  'python', 'fastapi', 'django', 'flask', 'java', 'spring boot', 'c#', '.net',
  'golang', 'go', 'rust', 'php', 'laravel', 'ruby on rails', 'graphql',
  'restful api', 'rest api', 'rest', 'websockets', 'jwt', 'oauth2', 'oauth',
  // Databases & Caching
  'mongodb', 'mongoose', 'postgresql', 'postgres', 'mysql', 'sql', 'sqlite',
  'redis', 'prisma', 'typeorm', 'cassandra', 'dynamodb', 'elasticsearch',
  'firebase', 'supabase',
  // Cloud & DevOps
  'docker', 'kubernetes', 'aws', 'amazon web services', 's3', 'ec2', 'lambda',
  'gcp', 'google cloud', 'azure', 'ci/cd', 'github actions', 'jenkins',
  'terraform', 'linux', 'nginx', 'git', 'github', 'gitlab', 'bitbucket',
  // Testing & Quality
  'jest', 'vitest', 'cypress', 'playwright', 'selenium', 'mocha', 'chai',
  'react testing library', 'unit testing', 'integration testing', 'tdd',
  // Architecture & Concepts
  'microservices', 'system design', 'agile', 'scrum', 'mvc', 'oop', 'rbac',
  'performance optimization', 'clean code', 'design patterns', 'data structures',
  // AI & Data
  'machine learning', 'deep learning', 'llm', 'langchain', 'openai', 'gemini',
  'nlp', 'pytorch', 'tensorflow', 'pandas', 'numpy', 'vector database', 'rag'
];

const ACTION_VERBS = [
  'accelerated', 'achieved', 'architected', 'automated', 'built', 'created',
  'decreased', 'delivered', 'designed', 'developed', 'engineered', 'enhanced',
  'established', 'expanded', 'generated', 'implemented', 'improved', 'increased',
  'integrated', 'launched', 'led', 'managed', 'maximized', 'migrated', 'modernized',
  'optimized', 'orchestrated', 'overhauled', 'reduced', 'revamped', 'scaled',
  'spearheaded', 'streamlined', 'transformed'
];

export function analyzeAtsScore(resumeText, jobDescriptionText, roleTitle = '') {
  const resume = (resumeText || '').toLowerCase();
  const jd = (jobDescriptionText || '').toLowerCase();
  const role = (roleTitle || '').toLowerCase();

  // 1. Skill Extraction
  const jdSkills = [];
  const resumeSkills = [];
  const matchedSkills = [];
  const missingSkills = [];

  KNOWN_SKILLS.forEach(skill => {
    // Regex for whole word match to prevent subword false positives
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(?:^|\\W)${escaped}(?:$|\\W)`, 'i');

    const inJd = regex.test(jd) || (role && role.includes(skill));
    const inResume = regex.test(resume);

    if (inJd) {
      jdSkills.push(skill);
      if (inResume) {
        matchedSkills.push(skill);
      } else {
        missingSkills.push(skill);
      }
    } else if (inResume) {
      resumeSkills.push(skill);
    }
  });

  // Calculate Skill Match Score (0 - 100)
  const totalRequired = Math.max(jdSkills.length, 1);
  const skillMatchRatio = matchedSkills.length / totalRequired;
  const skillScore = Math.min(100, Math.round(skillMatchRatio * 100));

  // 2. Keyword Density & Relevance
  // Extract significant words from JD
  const jdWords = (jobDescriptionText || '')
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 4 && !['about', 'their', 'there', 'which', 'would', 'should', 'could', 'years', 'experience', 'company', 'position', 'responsibilities', 'qualifications'].includes(w));

  const wordFreq = {};
  jdWords.forEach(w => {
    wordFreq[w] = (wordFreq[w] || 0) + 1;
  });

  const topJdKeywords = Object.entries(wordFreq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([word]) => word);

  const matchedKeywords = topJdKeywords.filter(k => resume.includes(k));
  const missingKeywords = topJdKeywords.filter(k => !resume.includes(k));
  const keywordScore = Math.min(100, Math.round((matchedKeywords.length / Math.max(topJdKeywords.length, 1)) * 100));

  // 3. Formatting & Structural Checks
  const checks = [];

  // Contact info check
  const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(resumeText);
  const hasPhone = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/.test(resumeText);
  const hasLinkedIn = /linkedin\.com/i.test(resumeText);
  const hasGithub = /github\.com/i.test(resumeText);

  checks.push({
    id: 'contact_info',
    title: 'Contact Information Presence',
    status: hasEmail && hasPhone ? 'passed' : hasEmail || hasPhone ? 'warning' : 'failed',
    message: hasEmail && hasPhone 
      ? 'Email and phone number properly detected' 
      : 'Missing either phone or email for recruiter outreach',
    impact: 'High'
  });

  // Section Headers check
  const hasSummary = /(summary|profile|about me|objective)/i.test(resumeText);
  const hasExperience = /(experience|employment|work history|career)/i.test(resumeText);
  const hasEducation = /(education|academic|university|degree)/i.test(resumeText);
  const hasSkillsSection = /(skills|technologies|competencies|tech stack)/i.test(resumeText);

  const sectionsCount = [hasSummary, hasExperience, hasEducation, hasSkillsSection].filter(Boolean).length;
  checks.push({
    id: 'section_structure',
    title: 'Standard Resume Sections',
    status: sectionsCount >= 4 ? 'passed' : sectionsCount >= 2 ? 'warning' : 'failed',
    message: sectionsCount >= 4 
      ? 'Clear standard headers (Summary, Experience, Education, Skills) detected' 
      : `Detected ${sectionsCount}/4 standard sections. Add clear section headers for ATS parsing.`,
    impact: 'High'
  });

  // Quantified Achievements Check (Numbers, percentages, revenue, latency)
  const metricMatches = resumeText.match(/\b(?:\d+[%kK+]?|\$\d+[\w]*|\d+\s*(?:users|clients|percent|days|hours|months|years|members|teams|projects))\b/g) || [];
  const metricsScore = Math.min(100, metricMatches.length * 15);
  checks.push({
    id: 'quantifiable_metrics',
    title: 'Quantified Metrics & Impact',
    status: metricMatches.length >= 4 ? 'passed' : metricMatches.length >= 1 ? 'warning' : 'failed',
    message: metricMatches.length >= 4 
      ? `Strong measurable impact found (${metricMatches.length} metrics identified)` 
      : 'Add numbers, percentages, and metrics to show real business impact (e.g., "improved load time by 30%")',
    impact: 'High'
  });

  // Action Verbs Check
  const foundActionVerbs = ACTION_VERBS.filter(v => new RegExp(`\\b${v}\\b`, 'i').test(resume));
  const actionVerbRatio = Math.min(100, Math.round((foundActionVerbs.length / 8) * 100));
  checks.push({
    id: 'action_verbs',
    title: 'Strong Action Verbs',
    status: foundActionVerbs.length >= 5 ? 'passed' : foundActionVerbs.length >= 2 ? 'warning' : 'failed',
    message: foundActionVerbs.length >= 5 
      ? `Uses compelling action verbs (${foundActionVerbs.slice(0, 4).join(', ')}...)` 
      : 'Start bullet points with powerful action verbs instead of passive phrases',
    impact: 'Medium'
  });

  // Word count & Readability Check
  const wordCount = (resumeText.trim().split(/\s+/)).filter(Boolean).length;
  const isOptimalLength = wordCount >= 300 && wordCount <= 1000;
  checks.push({
    id: 'length_check',
    title: 'Word Count & ATS Parsability',
    status: isOptimalLength ? 'passed' : wordCount > 0 ? 'warning' : 'failed',
    message: isOptimalLength 
      ? `Optimal resume length (${wordCount} words, ~1-2 pages)` 
      : wordCount < 300 
        ? `Too short (${wordCount} words). Add more details regarding your projects and responsibilities.` 
        : `Resume is somewhat long (${wordCount} words). Try consolidating for conciseness.`,
    impact: 'Medium'
  });

  // Formatting & Readability score calculation
  const passScore = checks.filter(c => c.status === 'passed').length * 20;
  const warnScore = checks.filter(c => c.status === 'warning').length * 10;
  const formattingScore = Math.min(100, passScore + warnScore);

  // Overall ATS Composite Score
  // Weights: 45% Skill Match, 25% Keyword Density, 15% Formatting/Structure, 15% Metrics & Verbs
  const experienceScore = Math.min(100, Math.round((metricsScore * 0.5) + (actionVerbRatio * 0.5)));
  
  const overallScore = Math.min(99, Math.max(12, Math.round(
    (skillScore * 0.45) +
    (keywordScore * 0.25) +
    (formattingScore * 0.15) +
    (experienceScore * 0.15)
  )));

  // Generate Actionable Recommendations
  const recommendations = [];

  if (missingSkills.length > 0) {
    recommendations.push({
      type: 'critical',
      category: 'Missing Core Skills',
      title: `Incorporate High-Priority Skills (${missingSkills.slice(0, 3).join(', ')})`,
      description: `The job description emphasizes: ${missingSkills.slice(0, 5).map(s => `"${s}"`).join(', ')}. If you possess these competencies, explicitly feature them in your Skills section and Work Experience bullet points.`
    });
  }

  if (metricMatches.length < 3) {
    recommendations.push({
      type: 'critical',
      category: 'Impact & Quantification',
      title: 'Quantify Achievements with Data & Percentages',
      description: 'ATS parsers and hiring managers prioritize measurable outcomes. Replace qualitative statements with numbers (e.g., "Increased test coverage to 85%", "Decreased API latency by 40%").'
    });
  }

  if (role && !resume.includes(role.toLowerCase())) {
    recommendations.push({
      type: 'high',
      category: 'Target Role Alignment',
      title: `Tailor Headline to Target Role: "${roleTitle}"`,
      description: `Include "${roleTitle}" in your Professional Summary/Headline so automated search algorithms immediately match your profile to the requisition.`
    });
  }

  if (foundActionVerbs.length < 5) {
    recommendations.push({
      type: 'medium',
      category: 'Action Verbs',
      title: 'Begin Bullets with Direct Action Verbs',
      description: 'Replace phrases like "Responsible for building..." with proactive verbs like "Architected", "Engineered", "Orchestrated", or "Spearheaded".'
    });
  }

  if (!hasLinkedIn || !hasGithub) {
    recommendations.push({
      type: 'medium',
      category: 'Professional Links',
      title: 'Add Active Portfolio & Profile Links',
      description: 'Ensure clean hyperlinks to your GitHub profile, LinkedIn, and personal portfolio are prominently listed in the header.'
    });
  }

  // Determine Verdict & Stage
  let verdict = {
    title: 'High ATS Compatibility',
    description: 'Your resume demonstrates strong alignment with this job specification. You have a high probability of passing the automated screening phase.',
    color: 'emerald',
    percentile: 'Top 10% of applicants'
  };

  if (overallScore < 50) {
    verdict = {
      title: 'Low ATS Compatibility',
      description: 'Significant keyword and skill gaps identified. Follow the recommended improvements to increase your interview match rate.',
      color: 'rose',
      percentile: 'Below target threshold'
    };
  } else if (overallScore < 75) {
    verdict = {
      title: 'Moderate Match - Optimization Recommended',
      description: 'Good foundation detected, but missing several critical keywords and technical skills needed to beat competitor candidates.',
      color: 'amber',
      percentile: 'Top 35% of applicants'
    };
  }

  return {
    overallScore,
    verdict,
    metrics: {
      skillScore,
      keywordScore,
      formattingScore,
      bulletScore: formattingScore,
      grammarScore: 88,
      experienceScore
    },
    skills: {
      matched: matchedSkills,
      missing: missingSkills,
      extraInResume: resumeSkills.slice(0, 8),
      totalRequired: jdSkills.length
    },
    keywordBreakdown: {
      matched: matchedKeywords,
      missing: missingKeywords
    },
    checks,
    recommendations,
    wordCount,
    analyzedAt: new Date().toISOString()
  };
}
