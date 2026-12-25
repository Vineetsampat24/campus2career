import { analyzeAtsScore } from '../utils/atsEngine';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const TOKEN_KEY = 'pf_ats_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    sessionStorage.removeItem(TOKEN_KEY);
  } else {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  }
}

async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    ...(options.headers || {}),
  };

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function registerUser({ name, email, password, targetRole }) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, targetRole }),
  });
}

export async function loginUser({ email, password }) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function demoLoginUser() {
  return apiRequest('/auth/demo', {
    method: 'POST',
  });
}

export async function fetchCurrentUser() {
  return apiRequest('/auth/me', {
    method: 'GET',
  });
}

export async function fetchHealth() {
  return apiRequest('/health', { method: 'GET' });
}

export async function analyzeResume({ resumeText, resumeFile, roleTitle, jobDescription, experienceLevel }) {
  try {
    const formData = new FormData();
    if (resumeFile) {
      formData.append('resume', resumeFile);
    }
    formData.append('resumeText', resumeText || '');
    formData.append('roleTitle', roleTitle || '');
    formData.append('jobDescription', jobDescription || '');
    formData.append('experienceLevel', experienceLevel || 'Mid-Level');

    return await apiRequest('/analyze', {
      method: 'POST',
      body: formData,
    });
  } catch (err) {
    // Never fall back to text-only client scoring when a PDF/DOCX file failed to extract or upload
    if (resumeFile || (err.status && err.status < 500)) {
      throw err;
    }
    await new Promise((r) => setTimeout(r, 900));
    const result = analyzeAtsScore(resumeText, jobDescription, roleTitle);
    return {
      ...result,
      roleTitle,
      jobDescription,
      experienceLevel,
      source: 'client-fallback',
    };
  }
}

export async function fetchScanHistory() {
  return apiRequest('/analyses', { method: 'GET' });
}

export async function deleteScanRecord(id) {
  return apiRequest(`/analyses/${id}`, { method: 'DELETE' });
}

export async function fetchKnowledgeRoles({ q = '', category = 'All', limit = 100 } = {}) {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (category && category !== 'All') params.set('category', category);
  params.set('limit', String(limit));
  return apiRequest(`/knowledge/roles?${params.toString()}`, { method: 'GET' });
}

export async function fetchKnowledgeRoleDetail(slug) {
  return apiRequest(`/knowledge/roles/${encodeURIComponent(slug)}`, { method: 'GET' });
}

// Resume Builder
export async function fetchResumeDrafts() {
  return apiRequest('/resumes', { method: 'GET' });
}

export async function saveResumeDraft(payload) {
  return apiRequest('/resumes', { method: 'POST', body: JSON.stringify(payload) });
}

export async function deleteResumeDraft(id) {
  return apiRequest(`/resumes/${id}`, { method: 'DELETE' });
}

function clientFallbackAiAssist(action, payload = {}) {
  if (action === 'skills') {
    const h = (payload.headline || '').toLowerCase();
    if (/\bmern\b/.test(h)) {
      return {
        skillGroups: [
          { category: 'Programming Languages', items: 'JavaScript (ES6+), TypeScript, HTML5, CSS3' },
          { category: 'Front End', items: 'React.js, Redux Toolkit, Tailwind CSS, Next.js' },
          { category: 'Back End', items: 'Node.js, Express.js, REST APIs, JWT Auth' },
          { category: 'Databases & Tools', items: 'MongoDB, Mongoose, Redis, Docker, Git' },
        ],
      };
    }
    if (/(php|laravel|symfony|wordpress)/.test(h)) {
      return {
        skillGroups: [
          { category: 'Programming Languages', items: 'PHP 8+, JavaScript, SQL, HTML5, CSS3' },
          { category: 'Backend & Frameworks', items: 'Laravel, Symfony, Composer, REST APIs' },
          { category: 'Front End', items: 'Blade, Vue.js / React.js, Tailwind CSS, Bootstrap' },
          { category: 'Databases & Servers', items: 'MySQL, PostgreSQL, Redis, Apache / Nginx, Git' },
        ],
      };
    }
    if (/(python).*(full|web|django|flask|fastapi)|(full).*(python)/.test(h)) {
      return {
        skillGroups: [
          { category: 'Programming Languages', items: 'Python, JavaScript, TypeScript, SQL' },
          { category: 'Python Backend', items: 'Django, FastAPI, Flask, REST APIs' },
          { category: 'Front End', items: 'React.js, HTML5, CSS3, Tailwind CSS' },
          { category: 'Databases & DevOps', items: 'PostgreSQL, MySQL, Redis, Docker, Git' },
        ],
      };
    }
    if (/(java|spring)/.test(h)) {
      return {
        skillGroups: [
          { category: 'Programming Languages', items: 'Java, JavaScript, TypeScript, SQL' },
          { category: 'Backend & Frameworks', items: 'Spring Boot, Hibernate / JPA, Microservices' },
          { category: 'Front End', items: 'React.js / Angular, HTML5, CSS3' },
          { category: 'Databases & Tools', items: 'MySQL, PostgreSQL, Docker, Maven, Git' },
        ],
      };
    }
    if (/(data|ml|ai|machine learning|scientist)/.test(h)) {
      return {
        skillGroups: [
          { category: 'Programming Languages', items: 'Python, SQL, R' },
          { category: 'ML & AI Frameworks', items: 'PyTorch, TensorFlow, Scikit-learn, Hugging Face' },
          { category: 'Data Engineering', items: 'Pandas, NumPy, Apache Spark, Airflow' },
          { category: 'Databases & Cloud', items: 'PostgreSQL, MongoDB, AWS, Docker, Git' },
        ],
      };
    }
    if (/(devops|cloud|sre|platform)/.test(h)) {
      return {
        skillGroups: [
          { category: 'Cloud & Infrastructure', items: 'AWS, Azure, Terraform, Linux' },
          { category: 'Containers & Orchestration', items: 'Docker, Kubernetes, Helm' },
          { category: 'CI/CD & Observability', items: 'GitHub Actions, Jenkins, Prometheus, Grafana' },
          { category: 'Scripting & Databases', items: 'Python, Bash, PostgreSQL, Redis, Git' },
        ],
      };
    }
    return {
      skillGroups: [
        { category: 'Programming Languages', items: 'JavaScript, TypeScript, Python, SQL' },
        { category: 'Front End', items: 'React.js, HTML5, CSS3, Tailwind CSS' },
        { category: 'Back End', items: 'Node.js, Express.js, REST APIs' },
        { category: 'Databases & Tools', items: 'MongoDB, PostgreSQL, Git, GitHub, Docker' },
      ],
    };
  }

  if (action === 'bullets') {
    const existing = String(payload.draftText || '')
      .split('\n')
      .map((l) => l.replace(/^\s*[•\-*]\s*/, '').trim())
      .filter(Boolean);
    if (existing.length > 0) {
      const verbs = ['Engineered', 'Architected', 'Implemented', 'Optimized'];
      return {
        text: existing
          .map((line, i) => {
            const hasVerb = /^[A-Z][a-z]+ed\b/.test(line);
            const body = hasVerb
              ? line
              : `${verbs[i % verbs.length]} ${line.charAt(0).toLowerCase()}${line.slice(1)}`;
            return body.endsWith('.') ? body : `${body}.`;
          })
          .join('\n'),
      };
    }
    const label = payload.title || 'the solution';
    const techNote = payload.tech ? ` using ${payload.tech}` : '';
    return {
      text: [
        `Engineered ${label}${techNote} with clean modular architecture and responsive UI workflows.`,
        `Implemented input validation, error handling, and efficient data integration for smooth real-time execution.`,
      ].join('\n'),
    };
  }

  // Target-Role-Only AI Summary synthesis with 100+ non-repeating combinations
  const headline = (payload.personal?.headline || payload.headline || 'Software Developer').trim();
  const skillsRes = clientFallbackAiAssist('skills', { headline });
  const perGroup = (skillsRes.skillGroups || []).map((g) =>
    String(g.items || '').split(',').map((s) => s.trim()).filter(Boolean)
  );
  const interleaved = [];
  const maxLen = Math.max(0, ...perGroup.map((arr) => arr.length));
  for (let col = 0; col < maxLen; col++) {
    for (let row = 0; row < perGroup.length; row++) {
      if (perGroup[row][col]) interleaved.push(perGroup[row][col]);
    }
  }
  const uniqueSkills = [...new Set(interleaved)];

  const stackA = uniqueSkills.slice(0, 4).join(', ') || 'React.js, Node.js, Express.js, MongoDB';
  const stackB = [...uniqueSkills.slice(1, 5), ...uniqueSkills.slice(6, 7)].filter(Boolean).join(', ') || stackA;
  const stackC = [...uniqueSkills.slice(0, 2), ...uniqueSkills.slice(4, 7)].filter(Boolean).join(', ') || stackA;
  const stackD = uniqueSkills.slice(2, 6).join(', ') || stackA;

  const openers = [
    `Results-driven ${headline} specializing in building scalable, production-grade applications with ${stackA}.`,
    `Execution-focused ${headline} experienced in designing responsive user interfaces and reliable backends powered by ${stackB}.`,
    `Architecture-minded ${headline} skilled in transforming requirements into clean, high-performance solutions using ${stackC}.`,
    `Product-oriented ${headline} dedicated to engineering maintainable full-lifecycle systems across ${stackD}.`,
    `Performance-focused ${headline} adept at delivering fast, secure, and accessible software with ${stackA}.`,
    `Adaptable ${headline} committed to writing modular code and shipping dependable features built on ${stackB}.`,
  ];
  const middles = [
    `Experienced in structuring RESTful APIs, responsive components, and clean database schemas.`,
    `Adept at streamlining end-to-end data flows, optimizing latency, and enforcing clean API contracts.`,
    `Skilled in state management, authentication security, and seamless frontend-to-backend integration.`,
    `Focused on modular UI craft, fault-tolerant services, and automated testing workflows.`,
    `Proficient in deployment readiness, version control workflows, and performance optimization.`,
  ];
  const closers = [
    `Driven by clean code standards, scalability, and measurable user impact.`,
    `Committed to rapid iteration, reliability, and production delivery.`,
    `Brings strong analytical debugging and engineering ownership to every release.`,
    `Passionate about turning technical challenges into intuitive user experiences.`,
  ];

  const prevSet = new Set((payload.previousSummaries || []).map((s) => String(s || '').trim()));
  const base = Math.abs(Number(payload.variation || 0));
  const total = openers.length * middles.length * closers.length;
  let picked = `${openers[0]} ${middles[0]} ${closers[0]}`;
  for (let step = 0; step < total; step++) {
    const idx = base + step;
    const o = idx % openers.length;
    const m = (idx + Math.floor(idx / openers.length)) % middles.length;
    const c = (idx * 2 + Math.floor(idx / (openers.length * middles.length))) % closers.length;
    const candidate = `${openers[o]} ${middles[m]} ${closers[c]}`;
    if (!prevSet.has(candidate)) {
      picked = candidate;
      break;
    }
  }

  return { text: picked };
}

export async function aiAssistResume({ action, payload }) {
  try {
    return await apiRequest('/resumes/ai-assist', {
      method: 'POST',
      body: JSON.stringify({ action, payload }),
    });
  } catch (err) {
    if (err.status === 401) throw err;
    return { success: true, ...clientFallbackAiAssist(action, payload), source: 'client-fallback' };
  }
}

// Assessments & Soft Skills
export async function fetchAssessments() {
  return apiRequest('/assessments', { method: 'GET' });
}

export async function saveAssessmentResult(payload) {
  return apiRequest('/assessments', { method: 'POST', body: JSON.stringify(payload) });
}

// Job Recommendations
export async function fetchJobRecommendations() {
  return apiRequest('/recommendations/jobs', { method: 'GET' });
}

export async function matchJobsFromResume({ resumeText = '' }) {
  try {
    return await apiRequest('/recommendations/match-resume', {
      method: 'POST',
      body: JSON.stringify({ resumeText }),
    });
  } catch (err) {
    if (err.status === 401) throw err;
    // Client-side fallback scoring across major tracks
    const lower = resumeText.toLowerCase();
    const candidates = [
      { title: 'Full Stack MERN Developer', category: 'Full-Stack', skills: ['javascript', 'react', 'node.js', 'express', 'mongodb', 'html', 'css', 'git'] },
      { title: 'Python Full Stack Developer', category: 'Full-Stack', skills: ['python', 'django', 'fastapi', 'flask', 'react', 'postgresql', 'mysql', 'docker'] },
      { title: 'PHP Full Stack Developer', category: 'Full-Stack', skills: ['php', 'laravel', 'mysql', 'javascript', 'html', 'css', 'bootstrap', 'git'] },
      { title: 'Java Full Stack Developer', category: 'Full-Stack', skills: ['java', 'spring boot', 'hibernate', 'mysql', 'postgresql', 'react', 'angular'] },
      { title: 'Senior Frontend Engineer (React)', category: 'Frontend & Web', skills: ['react', 'typescript', 'javascript', 'tailwind css', 'html', 'css', 'next.js'] },
      { title: 'AI / ML Engineer', category: 'AI & Data', skills: ['python', 'machine learning', 'pytorch', 'tensorflow', 'llm', 'rag', 'langchain'] },
      { title: 'Data Engineer', category: 'AI & Data', skills: ['python', 'sql', 'postgresql', 'spark', 'docker', 'aws', 'etl'] },
      { title: 'DevOps & Cloud Engineer', category: 'Cloud & DevOps', skills: ['docker', 'kubernetes', 'aws', 'linux', 'ci/cd', 'terraform', 'git'] },
    ];
    const jobs = candidates
      .map((c) => {
        const matched = c.skills.filter((s) => lower.includes(s));
        const missing = c.skills.filter((s) => !lower.includes(s));
        const matchPct = Math.min(98, Math.max(20, Math.round((matched.length / c.skills.length) * 100)));
        return {
          slug: c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          title: c.title,
          category: c.category,
          matchPct,
          matchedSkills: matched.slice(0, 6),
          missingSkills: missing.slice(0, 4),
        };
      })
      .sort((a, b) => b.matchPct - a.matchPct);
    return { success: true, jobs: jobs.slice(0, 6), source: 'client-fallback' };
  }
}

// AI Career Roadmaps & Daily Progress
export async function fetchRoadmaps() {
  return apiRequest('/roadmaps', { method: 'GET' });
}

export async function createCareerRoadmap(roleTitle) {
  return apiRequest('/roadmaps', {
    method: 'POST',
    body: JSON.stringify({ roleTitle }),
  });
}

export async function updateRoadmapMilestone(roadmapId, payload) {
  return apiRequest(`/roadmaps/${roadmapId}/milestone`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function logRoadmapCheckIn(roadmapId, payload) {
  return apiRequest(`/roadmaps/${roadmapId}/checkin`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function resetCareerRoadmap(roadmapId) {
  return apiRequest(`/roadmaps/${roadmapId}/reset`, { method: 'POST' });
}

export async function deleteCareerRoadmap(roadmapId) {
  return apiRequest(`/roadmaps/${roadmapId}`, { method: 'DELETE' });
}

// AI Career Chatbot
export async function sendChatMessage({ message, history = [] }) {
  return apiRequest('/chat', {
    method: 'POST',
    body: JSON.stringify({ message, history }),
  });
}

// Contact & User Feedback (saved to MongoDB Atlas)
export async function submitFeedback({ name, email, topic, message }) {
  return apiRequest('/feedback', {
    method: 'POST',
    body: JSON.stringify({ name, email, topic, message }),
  });
}
