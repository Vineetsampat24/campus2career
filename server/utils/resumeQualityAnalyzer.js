// Comprehensive Resume Format, Whitespace/Layout, Bullet Quality & Grammar Analyzer

const COMMON_MISSPELLINGS = {
  teh: 'the',
  adn: 'and',
  wiht: 'with',
  taht: 'that',
  thier: 'their',
  recieve: 'receive',
  recieved: 'received',
  receving: 'receiving',
  acheive: 'achieve',
  acheived: 'achieved',
  achievment: 'achievement',
  achievments: 'achievements',
  experiance: 'experience',
  experianced: 'experienced',
  exprience: 'experience',
  seperate: 'separate',
  seperated: 'separated',
  managment: 'management',
  mangement: 'management',
  develpoment: 'development',
  developement: 'development',
  developped: 'developed',
  devloped: 'developed',
  devloper: 'developer',
  developr: 'developer',
  proffesional: 'professional',
  profesional: 'professional',
  proficienty: 'proficiency',
  proficent: 'proficient',
  responsibilty: 'responsibility',
  responsiblities: 'responsibilities',
  responsable: 'responsible',
  sucessful: 'successful',
  sucessfully: 'successfully',
  succesful: 'successful',
  enviroment: 'environment',
  environement: 'environment',
  langauge: 'language',
  langauges: 'languages',
  knowlege: 'knowledge',
  knwoledge: 'knowledge',
  framwork: 'framework',
  famework: 'framework',
  databse: 'database',
  databses: 'databases',
  applicaton: 'application',
  aplication: 'application',
  appliaction: 'application',
  calender: 'calendar',
  adress: 'address',
  refernce: 'reference',
  refrences: 'references',
  colabrative: 'collaborative',
  colaboration: 'collaboration',
  colloboration: 'collaboration',
  optmize: 'optimize',
  optmized: 'optimized',
  optimzed: 'optimized',
  improvment: 'improvement',
  improvments: 'improvements',
  preformance: 'performance',
  performace: 'performance',
  perfromance: 'performance',
  algorithim: 'algorithm',
  algoritm: 'algorithm',
  architechture: 'architecture',
  architecure: 'architecture',
  architectedd: 'architected',
  integraton: 'integration',
  intergration: 'integration',
  documnetation: 'documentation',
  documetation: 'documentation',
  maintanance: 'maintenance',
  maintainance: 'maintenance',
  realiable: 'reliable',
  reliablity: 'reliability',
  scalabel: 'scalable',
  scalabilty: 'scalability',
  programing: 'programming',
  progamming: 'programming',
  certficate: 'certificate',
  certifcate: 'certificate',
  certificaton: 'certification',
  eduction: 'education',
  eductaion: 'education',
  universty: 'university',
  univeristy: 'university',
  colege: 'college',
  gradauted: 'graduated',
  enginner: 'engineer',
  enginer: 'engineer',
  enginering: 'engineering',
  engineeering: 'engineering',
  softwere: 'software',
  sofware: 'software',
  sotfware: 'software',
  frontendd: 'frontend',
  bachellor: 'bachelor',
  bachelore: 'bachelor',
  masterss: 'masters',
  analisys: 'analysis',
  anlaysis: 'analysis',
  analitics: 'analytics',
  anaytics: 'analytics',
  autmation: 'automation',
  automaton: 'automation',
  automatd: 'automated',
  deplyed: 'deployed',
  deployd: 'deployed',
  deploment: 'deployment',
  implemeted: 'implemented',
  implmented: 'implemented',
  implementaion: 'implementation',
  desgined: 'designed',
  desinged: 'designed',
  managd: 'managed',
  coordniated: 'coordinated',
  spearheded: 'spearheaded',
  streamlind: 'streamlined',
  buillt: 'built',
  creted: 'created',
  creatd: 'created',
  deliverd: 'delivered',
  enhancd: 'enhanced',
  reducted: 'reduced',
  incresed: 'increased',
  imporved: 'improved',
  customzied: 'customized',
  maintaned: 'maintained',
  troubleshoting: 'troubleshooting',
  debuging: 'debugging',
  testting: 'testing',
  versitile: 'versatile',
  passonate: 'passionate',
  dedicted: 'dedicated',
  communcation: 'communication',
  comunication: 'communication',
  organizaton: 'organization',
  orginization: 'organization',
  leadrship: 'leadership',
  leadershp: 'leadership',
  probelm: 'problem',
  problm: 'problem',
  soluton: 'solution',
  solutons: 'solutions',
  custmer: 'customer',
  customr: 'customer',
  bussiness: 'business',
  busines: 'business',
  buisness: 'business',
  finacial: 'financial',
  stategic: 'strategic',
  stratgy: 'strategy',
  effecient: 'efficient',
  efficent: 'efficient',
  effeciency: 'efficiency',
  accross: 'across',
  untill: 'until',
  reccomend: 'recommend',
  recomend: 'recommend',
  occured: 'occurred',
  occurence: 'occurrence',
  neccessary: 'necessary',
  necesary: 'necessary',
  definately: 'definitely',
  definitly: 'definitely',
  independant: 'independent',
  persistance: 'persistence',
  consistant: 'consistent',
  diferent: 'different',
  varoius: 'various',
  severl: 'several',
  numrous: 'numerous',
  indivdual: 'individual',
  tecnical: 'technical',
  techincal: 'technical',
  technolgy: 'technology',
  technolgies: 'technologies',
  infastructure: 'infrastructure',
  infrastructre: 'infrastructure',
  microservcies: 'microservices',
  microsrvices: 'microservices',
  authentcation: 'authentication',
  authetication: 'authentication',
  authorzation: 'authorization',
  datastructure: 'data structure',
  repositary: 'repository',
  repositry: 'repository',
  documentaton: 'documentation',
  portfolo: 'portfolio',
  intership: 'internship',
  internshp: 'internship',
  projectss: 'projects',
  skilss: 'skills',
  sumary: 'summary',
  summery: 'summary',
  objectve: 'objective',
  curriculam: 'curriculum',
  resumee: 'resume',
  acheiving: 'achieving',
  belive: 'believe',
  caluclate: 'calculate',
  compatable: 'compatible',
  competance: 'competence',
  consistancy: 'consistency',
  critera: 'criteria',
  excellant: 'excellent',
  familar: 'familiar',
  guidence: 'guidance',
  hieght: 'height',
  intutive: 'intuitive',
  judgement: 'judgment',
  miscellanous: 'miscellaneous',
  noticable: 'noticeable',
  oportunity: 'opportunity',
  oppertunity: 'opportunity',
  parrallel: 'parallel',
  practise: 'practice',
  privilage: 'privilege',
  publically: 'publicly',
  recruiteres: 'recruiters',
  relevent: 'relevant',
  revelant: 'relevant',
  schedul: 'schedule',
  shedule: 'schedule',
  sincerly: 'sincerely',
  succint: 'succinct',
  supercede: 'supersede',
  transfered: 'transferred',
  trulyy: 'truly',
  usablity: 'usability',
  usefull: 'useful',
  wether: 'whether',
  writting: 'writing',
  yearss: 'years',
};

const BRAND_CASING_RULES = [
  { regex: /\bjavascript\b/g, expected: 'JavaScript', label: 'javascript' },
  { regex: /\btypescript\b/g, expected: 'TypeScript', label: 'typescript' },
  { regex: /\bgithub\b/g, expected: 'GitHub', label: 'github' },
  { regex: /\blinkedin\b/g, expected: 'LinkedIn', label: 'linkedin' },
  { regex: /\bmongodb\b/g, expected: 'MongoDB', label: 'mongodb' },
  { regex: /\bpostgresql\b/g, expected: 'PostgreSQL', label: 'postgresql' },
  { regex: /\bmysql\b/g, expected: 'MySQL', label: 'mysql' },
  { regex: /\bgraphql\b/g, expected: 'GraphQL', label: 'graphql' },
];

const STRONG_ACTION_VERBS = new Set([
  'accelerated', 'achieved', 'administered', 'advised', 'analyzed', 'architected',
  'assembled', 'assessed', 'authored', 'automated', 'balanced', 'boosted', 'built',
  'calculated', 'championed', 'collaborated', 'compiled', 'completed', 'composed',
  'computed', 'configured', 'consolidated', 'constructed', 'consulted', 'converted',
  'coordinated', 'created', 'customized', 'decreased', 'defined', 'delivered',
  'deployed', 'designed', 'developed', 'devised', 'diagnosed', 'directed',
  'documented', 'drove', 'eliminated', 'enabled', 'enforced', 'engineered',
  'enhanced', 'ensured', 'established', 'evaluated', 'executed', 'expanded',
  'expedited', 'extracted', 'facilitated', 'finalized', 'forecasted', 'formed',
  'formulated', 'founded', 'generated', 'governed', 'guided', 'headed',
  'identified', 'illustrated', 'implemented', 'improved', 'increased', 'indexed',
  'influenced', 'initiated', 'innovated', 'inspected', 'installed', 'instituted',
  'integrated', 'introduced', 'invented', 'investigated', 'launched', 'led',
  'leveraged', 'maintained', 'managed', 'mapped', 'maximized', 'mentored',
  'migrated', 'minimized', 'modeled', 'modernized', 'monitored', 'negotiated',
  'operated', 'optimized', 'orchestrated', 'organized', 'overhauled', 'oversaw',
  'partnered', 'performed', 'pioneered', 'planned', 'prepared', 'presented',
  'prioritized', 'processed', 'produced', 'programmed', 'projected', 'promoted',
  'proposed', 'prototyped', 'provided', 'published', 'quantified', 'rebuilt',
  'recommended', 'reconciled', 'redesigned', 'reduced', 'reengineered', 'refined',
  'reformed', 'regulated', 'reinforced', 'remodeled', 'reorganized', 'repaired',
  'replaced', 'reported', 'researched', 'resolved', 'restructured', 'revamped',
  'reviewed', 'revised', 'revitalized', 'saved', 'scaled', 'scheduled', 'secured',
  'selected', 'served', 'shaped', 'simplified', 'simulated', 'solved', 'spearheaded',
  'specified', 'standardized', 'started', 'streamlined', 'strengthened', 'structured',
  'succeeded', 'summarized', 'supervised', 'supported', 'surpassed', 'sustained',
  'synthesized', 'systematized', 'tailored', 'tested', 'tracked', 'trained',
  'transformed', 'translated', 'trimmed', 'troubleshot', 'unified', 'upgraded',
  'utilized', 'validated', 'verified', 'visualized', 'won', 'wrote',
]);

const WEAK_OPENERS = [
  { regex: /^(?:i\s+)?worked\s+on\b/i, replacement: 'Engineered' },
  { regex: /^(?:i\s+)?was\s+responsible\s+for\b/i, replacement: 'Owned and delivered' },
  { regex: /^responsible\s+for\b/i, replacement: 'Spearheaded' },
  { regex: /^(?:i\s+)?helped\s+(?:to|with|in)?\b/i, replacement: 'Collaborated to deliver' },
  { regex: /^(?:i\s+)?assisted\s+(?:with|in)?\b/i, replacement: 'Supported and executed' },
  { regex: /^(?:i\s+)?did\b/i, replacement: 'Executed' },
  { regex: /^(?:i\s+)?made\b/i, replacement: 'Built' },
  { regex: /^(?:i\s+)?handled\b/i, replacement: 'Managed' },
  { regex: /^(?:i\s+)?used\b/i, replacement: 'Leveraged' },
  { regex: /^tasked\s+with\b/i, replacement: 'Delivered' },
  { regex: /^duties\s+included\b/i, replacement: 'Managed' },
];

const CLICHE_PHRASES = [
  'hardworking',
  'hard-working',
  'team player',
  'go-getter',
  'think outside the box',
  'synergy',
  'self-starter',
  'detail oriented individual',
  'fast learner',
  'guru',
  'ninja',
  'rockstar',
];

const AN_VOWEL_WORDS = new Set([
  'api', 'app', 'application', 'applications', 'architecture', 'architect',
  'automated', 'agile', 'analytics', 'android', 'aws', 'engineer', 'engineering',
  'enterprise', 'end-to-end', 'efficient', 'effective', 'intuitive', 'interactive',
  'internship', 'intern', 'issue', 'issues', 'object', 'optimized', 'optimization',
  'open-source', 'orm', 'oauth', 'oauth2', 'ui', 'ux', 'update', 'upgrade',
  'email', 'error', 'environment', 'event', 'express', 'elastic', 'algorithm',
  'ai', 'ml', 'etl', 'erp', 'ide', 'ios', 'iam', 'ec2', 'eks', 's3',
]);

const A_CONSONANT_SOUND_WORDS = new Set([
  'user', 'users', 'university', 'unified', 'unique', 'unit', 'universal',
  'utility', 'useful', 'ui', 'ux', 'url', 'uri',
]);

function maskUrlsAndEmails(text) {
  return String(text || '')
    .replace(/https?:\/\/\S+/gi, (m) => ' '.repeat(m.length))
    .replace(/\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g, (m) => ' '.repeat(m.length));
}

function matchCase(sourceWord, targetWord) {
  if (!sourceWord) return targetWord;
  if (sourceWord === sourceWord.toUpperCase()) return targetWord.toUpperCase();
  if (sourceWord[0] === sourceWord[0].toUpperCase()) {
    return targetWord.charAt(0).toUpperCase() + targetWord.slice(1);
  }
  return targetWord;
}

function isHeadingLine(line) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length > 48) return false;
  if (/^[•\-*▪◦‣–—]/.test(trimmed)) return false;
  return /^(summary|professional summary|profile|objective|about|experience|work experience|employment|projects|key projects|education|academic|skills|technical skills|core competencies|certifications?|awards?|achievements?|languages?|interests?|activities)$/i.test(
    trimmed.replace(/[:|]+$/g, '').trim()
  );
}

function rewriteWeakBullet(cleanBullet) {
  let rewritten = cleanBullet.trim();
  let matchedWeak = false;

  for (const w of WEAK_OPENERS) {
    if (w.regex.test(rewritten)) {
      rewritten = rewritten.replace(w.regex, w.replacement).replace(/\s{2,}/g, ' ').trim();
      matchedWeak = true;
      break;
    }
  }

  if (!matchedWeak) {
    // Strip leading "I " or capitalize first letter and prepend strong verb if missing
    rewritten = rewritten.replace(/^I\s+/i, '').trim();
    const firstWord = (rewritten.split(/\s+/)[0] || '').toLowerCase().replace(/[^a-z]/g, '');
    if (firstWord && !STRONG_ACTION_VERBS.has(firstWord)) {
      rewritten = `Engineered ${rewritten.charAt(0).toLowerCase()}${rewritten.slice(1)}`;
    } else if (rewritten) {
      rewritten = rewritten.charAt(0).toUpperCase() + rewritten.slice(1);
    }
  }

  if (!/[.!?]$/.test(rewritten)) {
    rewritten += '.';
  }
  if (!/\d+[%kK+]?/.test(rewritten)) {
    rewritten = rewritten.replace(/\.$/, ', measurably improving reliability and delivery speed.');
  }
  return rewritten;
}

/**
 * Extract lightweight structured contact + draft signals so AI suggestions
 * can smoothly prefill Resume Builder.
 */
function extractProfileFromResume(rawResume, roleTitle) {
  const lines = String(rawResume || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const emailMatch = rawResume.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = rawResume.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const linkedinMatch = rawResume.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[A-Za-z0-9_\-/%]+/i);
  const githubMatch = rawResume.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[A-Za-z0-9_\-/%]+/i);

  let fullName = '';
  for (const line of lines.slice(0, 4)) {
    if (
      !/@/.test(line) &&
      !/\d{4,}/.test(line) &&
      !/https?:\/\//i.test(line) &&
      !isHeadingLine(line) &&
      line.split(/\s+/).length >= 2 &&
      line.split(/\s+/).length <= 5 &&
      line.length <= 42
    ) {
      fullName = line.replace(/[|•].*$/, '').trim();
      break;
    }
  }

  return {
    fullName,
    headline: roleTitle || '',
    email: emailMatch ? emailMatch[0] : '',
    phone: phoneMatch ? phoneMatch[0] : '',
    linkedin: linkedinMatch ? linkedinMatch[0] : '',
    github: githubMatch ? githubMatch[0] : '',
  };
}

/**
 * Analyze resume layout, whitespace/spacing, bullet points, and grammar/spelling.
 */
export function analyzeResumeQuality(rawResume = '', roleTitle = '', skillCatalog = []) {
  const text = String(rawResume || '');
  const lines = text.split(/\r?\n/);
  const nonEmptyLines = lines.filter((l) => l.trim().length > 0);
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Build technical whitelist to prevent false-positive spell alerts on libraries/tools
  const techWhitelist = new Set([
    'mern', 'mean', 'lamp', 'rest', 'restful', 'graphql', 'grpc', 'json', 'yaml', 'xml',
    'html', 'html5', 'css', 'css3', 'scss', 'sass', 'jsx', 'tsx', 'npm', 'pnpm', 'yarn',
    'vite', 'webpack', 'babel', 'eslint', 'prettier', 'jwt', 'oauth', 'oauth2', 'crud',
    'rbac', 'ci/cd', 'cicd', 'devops', 'sre', 'qa', 'ui', 'ux', 'seo', 'ssr', 'csr',
    'btech', 'b.tech', 'mtech', 'm.tech', 'bca', 'mca', 'bsc', 'msc', 'cgpa', 'gpa',
    'aws', 'gcp', 'azure', 'ec2', 's3', 'rds', 'vpc', 'iam', 'eks', 'aks', 'gke',
    'kubectl', 'k8s', 'terraform', 'ansible', 'jenkins', 'github', 'gitlab', 'bitbucket',
    'vscode', 'colab', 'postman', 'figma', 'jira', 'trello', 'notion', 'vercel', 'netlify',
    'render', 'heroku', 'railway', 'mongodb', 'mongoose', 'postgresql', 'postgres', 'mysql',
    'sqlite', 'redis', 'prisma', 'sequelize', 'typeorm', 'fastapi', 'flask', 'django',
    'express', 'expressjs', 'nestjs', 'nextjs', 'reactjs', 'vuejs', 'angularjs', 'svelte',
    'tailwind', 'tailwindcss', 'bootstrap', 'shadcn', 'lucide', 'jspdf', 'tesseract',
    'pandas', 'numpy', 'scipy', 'scikit', 'sklearn', 'pytorch', 'tensorflow', 'keras',
    'langchain', 'openai', 'gemini', 'llm', 'llms', 'rag', 'nlp', 'opencv', 'springboot',
    'hibernate', 'maven', 'gradle', 'laravel', 'symfony', 'composer', 'wordpress',
    'leetcode', 'hackerrank', 'codechef', 'codeforces', 'kaggle', 'stackoverflow',
  ]);
  for (const s of skillCatalog || []) {
    if (s?.name) techWhitelist.add(String(s.name).toLowerCase());
    if (s?.key) techWhitelist.add(String(s.key).toLowerCase());
  }

  // =========================================================================
  // 1. VISUAL LAYOUT, SPACING & FORMATTING AUDIT
  // =========================================================================
  const multiSpaceLines = [];
  const punctuationSpaceIssues = [];
  const trailingSpaceCount = lines.filter((l) => /[ \t]+$/.test(l)).length;
  const tabLines = [];

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    const masked = maskUrlsAndEmails(trimmed);

    if (/\t/.test(line)) {
      tabLines.push({ lineNumber: idx + 1, text: trimmed.slice(0, 80) });
    }

    // Internal multi-spaces (2+ consecutive spaces inside content, not leading indent)
    const afterBullet = masked.replace(/^\s*(?:[•\-*▪◦‣–—]|\d+[.)])\s*/, '');
    if (/ {2,}/.test(afterBullet)) {
      multiSpaceLines.push({ lineNumber: idx + 1, text: trimmed.slice(0, 80) });
    }

    // Missing space after comma/semicolon/colon or space before comma/period
    if (/[a-zA-Z0-9]\s+[.,;:](?!\.)/.test(afterBullet)) {
      punctuationSpaceIssues.push({
        lineNumber: idx + 1,
        type: 'space-before-punct',
        text: trimmed.slice(0, 85),
        detail: 'Extra space before punctuation mark (e.g., "word ,")',
      });
    } else if (/[a-zA-Z],[a-zA-Z]/.test(afterBullet)) {
      punctuationSpaceIssues.push({
        lineNumber: idx + 1,
        type: 'missing-space-after-comma',
        text: trimmed.slice(0, 85),
        detail: 'Missing space after comma (e.g., "React,Node")',
      });
    }
  });

  // Blank-line rhythm
  const excessiveBlankGaps = (text.match(/\r?\n[ \t]*\r?\n[ \t]*\r?\n+/g) || []).length;
  const blankLineCount = lines.filter((l) => l.trim() === '').length;
  const wallOfTextParagraphs = nonEmptyLines.filter(
    (l) => !/^\s*(?:[•\-*▪◦‣–—]|\d+[.)])/.test(l) && l.trim().split(/\s+/).length > 42
  );

  // Date format consistency check
  const dateStylesFound = new Set();
  if (/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}\b/i.test(text)) {
    dateStylesFound.add('Month YYYY');
  }
  if (/\b\d{1,2}\/\d{4}\b/.test(text)) {
    dateStylesFound.add('MM/YYYY');
  }
  if (/\b\d{4}\s*[-–—]\s*(?:\d{4}|present|current)\b/i.test(text)) {
    dateStylesFound.add('YYYY - YYYY');
  }
  const mixedDateFormats = dateStylesFound.size > 2;

  // Section spacing & headers
  const hasSummary = /(summary|profile|about me|objective)/i.test(text);
  const hasExperienceOrProjects = /(experience|employment|work history|projects|internship)/i.test(text);
  const hasEducation = /(education|academic|university|degree|college)/i.test(text);
  const hasSkillsSection = /(skills|technologies|competencies|tech stack)/i.test(text);
  const detectedSectionsCount = [
    hasSummary,
    hasExperienceOrProjects,
    hasEducation,
    hasSkillsSection,
  ].filter(Boolean).length;

  const avgWordsPerLine = nonEmptyLines.length > 0
    ? Math.round((wordCount / nonEmptyLines.length) * 10) / 10
    : 0;
  const estimatedPages =
    wordCount === 0 ? '0 Pages' : wordCount <= 480 ? '1 Page (Crisp)' : wordCount <= 920 ? '1–2 Pages' : '2+ Pages (Dense)';

  // Bullet extraction for layout & bullet checks
  const bulletLines = [];
  const allCandidateBullets = [];
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    const bulletMatch = trimmed.match(/^([•\-*▪◦‣–—]|\d+[.)])\s+(.+)$/);
    if (bulletMatch) {
      const symbol = /^\d/.test(bulletMatch[1]) ? 'numbered' : bulletMatch[1];
      const body = bulletMatch[2].trim();
      bulletLines.push({ lineNumber: idx + 1, symbol, body, words: body.split(/\s+/).filter(Boolean).length });
      allCandidateBullets.push({ lineNumber: idx + 1, body, explicit: true });
    } else if (
      !isHeadingLine(trimmed) &&
      !/@/.test(trimmed) &&
      !/linkedin\.com|github\.com/i.test(trimmed) &&
      trimmed.split(/\s+/).length >= 8 &&
      /[.!?]$/.test(trimmed)
    ) {
      allCandidateBullets.push({ lineNumber: idx + 1, body: trimmed, explicit: false });
    }
  });

  const bulletRatioPct = nonEmptyLines.length > 0
    ? Math.min(100, Math.round((bulletLines.length / Math.max(nonEmptyLines.length - 4, 1)) * 100))
    : 0;

  const layoutFindings = [
    {
      id: 'whitespace_rhythm',
      title: 'Whitespace & Blank-Line Balance',
      status:
        excessiveBlankGaps === 0 && wallOfTextParagraphs.length === 0 && (nonEmptyLines.length < 8 || blankLineCount >= 2)
          ? 'passed'
          : excessiveBlankGaps > 1 || wallOfTextParagraphs.length >= 2
            ? 'failed'
            : 'warning',
      metric:
        excessiveBlankGaps > 0
          ? `${excessiveBlankGaps} oversized gaps`
          : wallOfTextParagraphs.length > 0
            ? `${wallOfTextParagraphs.length} dense blocks`
            : 'Balanced',
      detail:
        excessiveBlankGaps > 0
          ? `Found ${excessiveBlankGaps} places with 3+ consecutive blank lines creating uneven page gaps.`
          : wallOfTextParagraphs.length > 0
            ? `Found ${wallOfTextParagraphs.length} dense block(s) over 42 words without line breaks or bullet points.`
            : nonEmptyLines.length >= 8 && blankLineCount < 2
              ? 'Very few blank lines separating sections — add breathing room between sections.'
              : 'Clean vertical rhythm between sections with readable line spacing.',
      fixHint: 'Use a single clean blank line between sections and break long paragraphs into 1–2 line bullets.',
    },
    {
      id: 'inline_spacing',
      title: 'Character Spacing, Tabs & Alignment',
      status:
        multiSpaceLines.length === 0 && tabLines.length === 0
          ? 'passed'
          : multiSpaceLines.length <= 2 && tabLines.length === 0
            ? 'warning'
            : 'failed',
      metric:
        multiSpaceLines.length + tabLines.length === 0
          ? 'Clean'
          : `${multiSpaceLines.length} double-space • ${tabLines.length} tab lines`,
      detail:
        multiSpaceLines.length === 0 && tabLines.length === 0
          ? 'No irregular double-spaces or multi-column tab artifacts detected.'
          : `Detected ${multiSpaceLines.length} line(s) with consecutive double spaces and ${tabLines.length} tab character(s) that can split columns in ATS parsers.`,
      fixHint: 'Replace consecutive spaces/tabs with clean single spaces and use standard builder columns.',
      examples: multiSpaceLines.slice(0, 3).map((x) => `Line ${x.lineNumber}: "${x.text}"`),
    },
    {
      id: 'punct_spacing',
      title: 'Punctuation Spacing Hygiene',
      status:
        punctuationSpaceIssues.length === 0
          ? 'passed'
          : punctuationSpaceIssues.length <= 2
            ? 'warning'
            : 'failed',
      metric: punctuationSpaceIssues.length === 0 ? 'Spotless' : `${punctuationSpaceIssues.length} spacing issues`,
      detail:
        punctuationSpaceIssues.length === 0
          ? 'All commas, colons, and periods have clean single-space separation.'
          : `Found ${punctuationSpaceIssues.length} punctuation spacing mismatch(es) (missing space after comma or stray space before punctuation).`,
      fixHint: 'Keep zero spaces before punctuation and one clean space after every comma or period.',
      examples: punctuationSpaceIssues.slice(0, 3).map((p) => `Line ${p.lineNumber}: ${p.text}`),
    },
    {
      id: 'section_scannability',
      title: 'Section Headings & Scannability',
      status:
        detectedSectionsCount >= 4 && bulletLines.length >= 4
          ? 'passed'
          : detectedSectionsCount >= 3
            ? 'warning'
            : 'failed',
      metric: `${detectedSectionsCount}/4 sections • ${bulletRatioPct}% bulleted`,
      detail:
        detectedSectionsCount >= 4 && bulletLines.length >= 4
          ? 'Standard headings (Summary, Experience/Projects, Education, Skills) and bulleted structure make 6-second recruiter scanning effortless.'
          : `Detected ${detectedSectionsCount}/4 core headings and ${bulletLines.length} bulleted lines. Clear headings + bullets strongly improve ATS & visual scannability.`,
      fixHint: 'Label sections clearly (Summary, Technical Skills, Projects, Experience, Education).',
    },
    {
      id: 'date_consistency',
      title: 'Date & Page Density Balance',
      status:
        !mixedDateFormats && wordCount >= 220 && wordCount <= 980
          ? 'passed'
          : mixedDateFormats || (wordCount > 0 && wordCount < 220) || wordCount > 980
            ? 'warning'
            : 'failed',
      metric: `${wordCount} words • ${estimatedPages}`,
      detail: mixedDateFormats
        ? `Detected mixed date formats (${Array.from(dateStylesFound).join(', ')}). Keep one consistent date format throughout.`
        : wordCount < 220
          ? `Resume is quite brief (${wordCount} words). Aim for 320–750 words for strong 1-page visual balance.`
          : wordCount > 980
            ? `Dense resume (${wordCount} words). Trim redundant phrasing so key wins stand out with whitespace.`
            : `Well-balanced ${wordCount}-word density (${estimatedPages}) with consistent formatting.`,
      fixHint: 'Standardize all dates to "Month YYYY" (e.g., "May 2025 – Present") and keep 1–2 clean pages.',
    },
  ];

  const layoutPass = layoutFindings.filter((f) => f.status === 'passed').length;
  const layoutWarn = layoutFindings.filter((f) => f.status === 'warning').length;
  const layoutScore = Math.min(100, Math.round(((layoutPass * 20 + layoutWarn * 11) / 100) * 100));

  // =========================================================================
  // 2. BULLET POINTS AUDIT & REWRITE SUGGESTIONS
  // =========================================================================
  const symbolCounts = {};
  bulletLines.forEach((b) => {
    symbolCounts[b.symbol] = (symbolCounts[b.symbol] || 0) + 1;
  });
  const distinctSymbols = Object.keys(symbolCounts);
  const mixedBulletSymbols = distinctSymbols.length > 1;

  let strongVerbBullets = 0;
  let quantifiedBullets = 0;
  const tooLongBullets = [];
  const tooShortBullets = [];
  const weakBullets = [];

  const bulletsToInspect = bulletLines.length > 0 ? bulletLines : allCandidateBullets.map((b) => ({
    lineNumber: b.lineNumber,
    symbol: 'none',
    body: b.body,
    words: b.body.split(/\s+/).filter(Boolean).length,
  }));

  bulletsToInspect.forEach((b) => {
    const clean = b.body.trim();
    const firstWord = (clean.split(/\s+/)[0] || '').toLowerCase().replace(/[^a-z]/g, '');
    const startsWeak = WEAK_OPENERS.some((w) => w.regex.test(clean)) || /^(i|my|we|our)\b/i.test(clean);
    const hasStrongVerb = !startsWeak && STRONG_ACTION_VERBS.has(firstWord);

    if (hasStrongVerb) strongVerbBullets += 1;
    else weakBullets.push(b);

    if (/\b(?:\d+[%kK+xX]?|\$\d+[\w]*|\d+\s*(?:users|clients|ms|sec|seconds|hours|days|projects|apis|endpoints|pages|members))\b/i.test(clean)) {
      quantifiedBullets += 1;
    }

    if (b.words > 28) tooLongBullets.push(b);
    else if (b.words < 5) tooShortBullets.push(b);
  });

  const totalBullets = bulletLines.length;
  const inspectedCount = bulletsToInspect.length;
  const avgBulletWords = inspectedCount > 0
    ? Math.round(bulletsToInspect.reduce((acc, b) => acc + b.words, 0) / inspectedCount)
    : 0;

  let bulletScore = 45;
  if (totalBullets === 0 && wallOfTextParagraphs.length > 0) {
    bulletScore = 32;
  } else if (inspectedCount > 0) {
    const countPts = totalBullets >= 6 && totalBullets <= 24 ? 25 : totalBullets >= 3 ? 16 : 6;
    const stylePts = !mixedBulletSymbols && totalBullets > 0 ? 15 : 6;
    const verbPts = Math.round((strongVerbBullets / inspectedCount) * 30);
    const metricPts = Math.min(20, Math.round((quantifiedBullets / Math.max(inspectedCount * 0.5, 1)) * 20));
    const concisePts = tooLongBullets.length === 0 ? 10 : Math.max(2, 10 - tooLongBullets.length * 3);
    bulletScore = Math.min(99, countPts + stylePts + verbPts + metricPts + concisePts);
  }

  const rewriteSuggestions = [];
  const candidatesForRewrite = [
    ...weakBullets.slice(0, 3),
    ...tooLongBullets.filter((b) => !weakBullets.includes(b)).slice(0, 2),
  ].slice(0, 4);

  for (const b of candidatesForRewrite) {
    const reason = b.words > 28
      ? `Long bullet (${b.words} words) — tighten to under 24 words for fast ATS & recruiter scanning.`
      : 'Starts without a strong ownership verb or measurable impact.';
    rewriteSuggestions.push({
      lineNumber: b.lineNumber,
      original: b.body,
      improved: rewriteWeakBullet(b.body),
      reason,
    });
  }

  // =========================================================================
  // 3. GRAMMAR, SPELLING & WRITING MECHANICS AUDIT
  // =========================================================================
  const grammarIssues = [];
  const seenIssueKeys = new Set();

  const addIssue = (issue) => {
    const dedupe = `${issue.category}:${issue.lineNumber}:${issue.found.toLowerCase()}`;
    if (seenIssueKeys.has(dedupe)) return;
    seenIssueKeys.add(dedupe);
    grammarIssues.push({
      id: `gi_${grammarIssues.length + 1}`,
      ...issue,
    });
  };

  lines.forEach((rawLine, idx) => {
    const lineNumber = idx + 1;
    const trimmed = rawLine.trim();
    if (!trimmed) return;

    const cleanLine = maskUrlsAndEmails(trimmed);

    // A) Spelling checks against curated resume typo lexicon
    const tokenMatches = cleanLine.matchAll(/\b([A-Za-z]{2,})\b/g);
    for (const m of tokenMatches) {
      const token = m[1];
      const lower = token.toLowerCase();
      if (techWhitelist.has(lower)) continue;
      if (COMMON_MISSPELLINGS[lower]) {
        const corrected = matchCase(token, COMMON_MISSPELLINGS[lower]);
        addIssue({
          category: 'Spelling',
          severity: 'critical',
          title: `Possible typo: "${token}"`,
          snippet: trimmed.slice(0, 110),
          found: token,
          suggestion: corrected,
          explanation: `Spelling mistake detected. Replace "${token}" with "${corrected}".`,
          lineNumber,
        });
      }
    }

    // B) Repeated consecutive word ("the the", "and and")
    const repeatMatch = cleanLine.match(/\b([A-Za-z]{1,14})\s+\1\b/i);
    if (repeatMatch && !/^(had|that)$/i.test(repeatMatch[1])) {
      addIssue({
        category: 'Grammar',
        severity: 'critical',
        title: `Repeated word: "${repeatMatch[0]}"`,
        snippet: trimmed.slice(0, 110),
        found: repeatMatch[0],
        suggestion: repeatMatch[1],
        explanation: `Duplicate adjacent word "${repeatMatch[0]}" detected.`,
        lineNumber,
      });
    }

    // C) First-person pronouns in resume body ("I", "me", "my", "we", "our")
    const pronounMatch = cleanLine.match(/(?:^|\s)(I|me|my|mine|myself|we|our|ours)(?=\s|[,.!?;:]|$)/);
    if (pronounMatch && !/^objective/i.test(trimmed)) {
      const foundWord = pronounMatch[1];
      // Avoid flagging roman numeral "I" inside titles like "Phase I" or "Tier I"
      if (!(foundWord === 'I' && /(?:phase|part|tier|level|grade|chapter|section)\s+I\b/i.test(cleanLine))) {
        addIssue({
          category: 'Tone & Style',
          severity: 'warning',
          title: `Avoid first-person pronoun "${foundWord}"`,
          snippet: trimmed.slice(0, 110),
          found: foundWord,
          suggestion: 'Start directly with an action verb (implied first-person)',
          explanation: 'Standard ATS resumes omit personal pronouns ("I", "my", "we") and begin statements directly with strong verbs.',
          lineNumber,
        });
      }
    }

    // D) Article agreement ("a" vs "an")
    const articleMatches = cleanLine.matchAll(/\b(a|an)\s+([A-Za-z][A-Za-z0-9-]*)\b/gi);
    for (const am of articleMatches) {
      const article = am[1];
      const nextWord = am[2];
      const nextLower = nextWord.toLowerCase();
      if (article.toLowerCase() === 'a' && AN_VOWEL_WORDS.has(nextLower)) {
        addIssue({
          category: 'Grammar',
          severity: 'warning',
          title: `Article mismatch: "${article} ${nextWord}"`,
          snippet: trimmed.slice(0, 110),
          found: `${article} ${nextWord}`,
          suggestion: `${article[0] === 'A' ? 'An' : 'an'} ${nextWord}`,
          explanation: `"${nextWord}" begins with a vowel sound and should take "an" instead of "a".`,
          lineNumber,
        });
      } else if (
        article.toLowerCase() === 'an' &&
        (A_CONSONANT_SOUND_WORDS.has(nextLower) ||
          (/^[bcdfghjklmnpqrstvwxyz]/i.test(nextWord) &&
            !/^(?:hour|hours|honest|honor|honour|heir)/i.test(nextWord) &&
            !/^[FHLMNRSX][A-Z0-9-]*$/.test(nextWord)))
      ) {
        addIssue({
          category: 'Grammar',
          severity: 'warning',
          title: `Article mismatch: "${article} ${nextWord}"`,
          snippet: trimmed.slice(0, 110),
          found: `${article} ${nextWord}`,
          suggestion: `${article[0] === 'A' ? 'A' : 'a'} ${nextWord}`,
          explanation: `"${nextWord}" starts with a consonant sound and takes "a" instead of "an".`,
          lineNumber,
        });
      }
    }

    // E) Common resume grammar slips
    const grammarPatterns = [
      {
        regex: /\b(was|were)\s+(built|developed|created|designed|implemented|managed)\s+by\b/i,
        title: 'Passive voice construction',
        suggestion: 'Rewrite in active voice starting with the action verb',
        explanation: 'Active voice ("Architected X") reads faster and scores stronger with recruiters than passive voice ("was built by").',
        severity: 'warning',
      },
      {
        regex: /\b(has|have)\s+(build|develop|create|design|manage|work|implement)\b/i,
        title: 'Verb tense / participle mismatch',
        suggestion: 'Use past participle (e.g., "have built", "developed", "implemented")',
        explanation: 'Auxiliary "has/have" must be followed by the past participle form of the verb.',
        severity: 'critical',
      },
      {
        regex: /\b(could|would|should)\s+of\b/i,
        title: 'Incorrect phrasing ("of" instead of "have")',
        suggestion: 'Replace "of" with "have"',
        explanation: 'Use "could have" / "would have" instead of "could of".',
        severity: 'critical',
      },
      {
        regex: /\bmore\s+better\b/i,
        title: 'Double comparative ("more better")',
        suggestion: 'better',
        explanation: '"Better" is already comparative — omit "more".',
        severity: 'critical',
      },
      {
        regex: /\bskills\s+includes\b|\bprojects\s+includes\b|\btools\s+includes\b/i,
        title: 'Subject-verb agreement error',
        suggestion: 'Use plural verb "include"',
        explanation: 'Plural nouns ("skills", "projects", "tools") take "include", not "includes".',
        severity: 'critical',
      },
      {
        regex: /\b(team|company|system|app)\s+were\b/i,
        title: 'Singular noun with plural verb ("were")',
        suggestion: 'Use singular "was" or pluralize the subject',
        explanation: 'Singular nouns take "was" rather than "were".',
        severity: 'warning',
      },
    ];

    for (const gp of grammarPatterns) {
      const gm = cleanLine.match(gp.regex);
      if (gm) {
        addIssue({
          category: 'Grammar',
          severity: gp.severity,
          title: gp.title,
          snippet: trimmed.slice(0, 110),
          found: gm[0],
          suggestion: gp.suggestion,
          explanation: gp.explanation,
          lineNumber,
        });
      }
    }

    // F) Lowercase bullet start
    const bulletBodyMatch = cleanLine.match(/^[•\-*▪◦‣–—]\s+([a-z][a-zA-Z0-9-]{2,})/);
    if (bulletBodyMatch) {
      const fw = bulletBodyMatch[1];
      if (!/^(iOS|jQuery|npm|eCommerce|gRPC|tRPC)$/.test(fw) && !techWhitelist.has(fw.toLowerCase())) {
        addIssue({
          category: 'Grammar',
          severity: 'warning',
          title: `Bullet starts with lowercase "${fw}"`,
          snippet: trimmed.slice(0, 110),
          found: fw,
          suggestion: fw.charAt(0).toUpperCase() + fw.slice(1),
          explanation: 'Every resume bullet point should begin with a capitalized action verb.',
          lineNumber,
        });
      }
    }

    // G) Punctuation spacing errors
    const spaceBeforePunct = cleanLine.match(/([a-zA-Z0-9]+\s+[.,;:](?!\.))/);
    if (spaceBeforePunct) {
      addIssue({
        category: 'Punctuation',
        severity: 'warning',
        title: 'Extra space before punctuation',
        snippet: trimmed.slice(0, 110),
        found: spaceBeforePunct[1],
        suggestion: spaceBeforePunct[1].replace(/\s+([.,;:])/, '$1'),
        explanation: 'Remove spaces before periods, commas, semicolons, or colons.',
        lineNumber,
      });
    }

    const noSpaceComma = cleanLine.match(/([a-zA-Z]{2,},[a-zA-Z]{2,})/);
    if (noSpaceComma) {
      addIssue({
        category: 'Punctuation',
        severity: 'warning',
        title: 'Missing space after comma',
        snippet: trimmed.slice(0, 110),
        found: noSpaceComma[1],
        suggestion: noSpaceComma[1].replace(',', ', '),
        explanation: 'Add a single space after commas so ATS tokenizers split keywords properly.',
        lineNumber,
      });
    }

    if (/^\s*(?:[•\-*▪◦‣–—]|\d+[.)])/.test(trimmed) && / {2,}/.test(trimmed.replace(/^\s*(?:[•\-*▪◦‣–—]|\d+[.)])\s*/, ''))) {
      addIssue({
        category: 'Punctuation',
        severity: 'polish',
        title: 'Irregular double spaces inside bullet',
        snippet: trimmed.slice(0, 110),
        found: 'Multiple consecutive spaces',
        suggestion: 'Collapse to single spaces',
        explanation: 'Extra internal spaces make layout look uneven and can break text-wrap.',
        lineNumber,
      });
    }

    // H) Official technology brand casing
    for (const br of BRAND_CASING_RULES) {
      if (br.regex.test(cleanLine)) {
        addIssue({
          category: 'Tone & Style',
          severity: 'polish',
          title: `Capitalization polish: "${br.label}" → "${br.expected}"`,
          snippet: trimmed.slice(0, 110),
          found: br.label,
          suggestion: br.expected,
          explanation: `Use standard brand casing "${br.expected}" for clean technical presentation.`,
          lineNumber,
        });
      }
    }

    // I) Overused cliché / buzzwords
    const lowerLine = cleanLine.toLowerCase();
    for (const cliche of CLICHE_PHRASES) {
      const cRegex = new RegExp(`\\b${cliche.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}\\b`, 'i');
      if (cRegex.test(lowerLine)) {
        addIssue({
          category: 'Tone & Style',
          severity: 'polish',
          title: `Replace cliché phrase: "${cliche}"`,
          snippet: trimmed.slice(0, 110),
          found: cliche,
          suggestion: 'Show concrete proof through project metrics instead',
          explanation: `Recruiters discount vague buzzwords like "${cliche}". Replace it with a tangible deliverable or outcome.`,
          lineNumber,
        });
      }
    }
  });

  // Sort issues: critical first, then warning, then polish
  const sevWeight = { critical: 0, warning: 1, polish: 2 };
  grammarIssues.sort((a, b) => (sevWeight[a.severity] ?? 9) - (sevWeight[b.severity] ?? 9) || a.lineNumber - b.lineNumber);

  const criticalCount = grammarIssues.filter((i) => i.severity === 'critical').length;
  const warningCount = grammarIssues.filter((i) => i.severity === 'warning').length;
  const polishCount = grammarIssues.filter((i) => i.severity === 'polish').length;

  const grammarScore = Math.max(
    28,
    Math.min(100, 100 - criticalCount * 12 - warningCount * 6 - polishCount * 2)
  );

  const extractedProfile = extractProfileFromResume(text, roleTitle);

  return {
    formatAudit: {
      score: layoutScore,
      wordCount,
      lineCount: nonEmptyLines.length,
      estimatedPages,
      avgWordsPerLine,
      bulletRatioPct,
      detectedSectionsCount,
      excessiveBlankGaps,
      multiSpaceCount: multiSpaceLines.length,
      punctuationSpaceCount: punctuationSpaceIssues.length,
      mixedDateFormats,
      findings: layoutFindings,
    },
    bulletAudit: {
      score: bulletScore,
      totalBullets,
      inspectedCount,
      avgBulletWords,
      strongVerbBullets,
      quantifiedBullets,
      tooLongCount: tooLongBullets.length,
      tooShortCount: tooShortBullets.length,
      mixedBulletSymbols,
      bulletSymbolsUsed: distinctSymbols,
      rewriteSuggestions,
    },
    grammarAudit: {
      score: grammarScore,
      totalIssues: grammarIssues.length,
      counts: {
        spelling: grammarIssues.filter((i) => i.category === 'Spelling').length,
        grammar: grammarIssues.filter((i) => i.category === 'Grammar').length,
        punctuation: grammarIssues.filter((i) => i.category === 'Punctuation').length,
        style: grammarIssues.filter((i) => i.category === 'Tone & Style').length,
      },
      issues: grammarIssues.slice(0, 28),
    },
    extractedProfile,
  };
}
