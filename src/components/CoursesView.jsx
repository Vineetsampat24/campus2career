import React, { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  FolderGit2,
  ArrowRight,
  Code2,
  Award,
  BadgeDollarSign,
} from 'lucide-react';

const DOMAIN_COURSES = [
  // Full-Stack MERN
  {
    domain: 'Full-Stack MERN',
    title: 'React.js Modern Patterns & State',
    topics: ['Hooks & Custom Hooks', 'Context & Zustand', 'Performance Optimization', 'Component Architecture'],
    project: 'Build a multi-view career dashboard with optimistic updates and live search.',
    url: 'https://react.dev/learn',
    practiceLinks: [
      { label: 'W3Schools React', url: 'https://www.w3schools.com/react/' },
      { label: 'GeeksforGeeks React', url: 'https://www.geeksforgeeks.org/reactjs-tutorials/' },
      { label: 'freeCodeCamp Frontend', url: 'https://www.freecodecamp.org/learn/front-end-development-libraries/' },
    ],
    certLinks: [
      { label: 'freeCodeCamp Front End Cert', url: 'https://www.freecodecamp.org/learn/front-end-development-libraries/' },
      { label: 'Infosys Springboard React', url: 'https://infyspringboard.onwingspan.com/' },
    ],
    paidCertLinks: [
      { label: 'Coursera • Meta Front-End Dev', url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer' },
      { label: 'Udemy • React Complete Guide', url: 'https://www.udemy.com/topic/react/' },
    ],
  },
  {
    domain: 'Full-Stack MERN',
    title: 'Node.js, Express & MongoDB Backend',
    topics: ['REST APIs & JWT Auth', 'Mongoose Schemas & Indexes', 'Aggregation Pipelines', 'Middleware'],
    project: 'Create a secure file-upload & analytics backend with role-based access control.',
    url: 'https://expressjs.com/',
    practiceLinks: [
      { label: 'W3Schools Node.js', url: 'https://www.w3schools.com/nodejs/' },
      { label: 'GeeksforGeeks MongoDB', url: 'https://www.geeksforgeeks.org/mongodb-tutorial/' },
    ],
    certLinks: [
      { label: 'AICTE EduSkills MERN', url: 'https://internship.aicte-india.org/' },
      { label: 'MongoDB University Free', url: 'https://learn.mongodb.com/' },
      { label: 'freeCodeCamp Back End Cert', url: 'https://www.freecodecamp.org/learn/back-end-development-and-apis/' },
    ],
    paidCertLinks: [
      { label: 'Coursera • IBM Full-Stack JS', url: 'https://www.coursera.org/professional-certificates/ibm-full-stack-cloud-developer' },
      { label: 'Udemy • Node & Express Bootcamp', url: 'https://www.udemy.com/topic/nodejs/' },
    ],
  },

  // Python Full Stack
  {
    domain: 'Python Full Stack',
    title: 'Python, Django & FastAPI Full Stack',
    topics: ['Python OOP & AsyncIO', 'Django MVT & ORM', 'FastAPI Pydantic REST', 'PostgreSQL & React UI'],
    project: 'Build an end-to-end job tracker with Django/FastAPI REST endpoints and dynamic HTML/React UI.',
    url: 'https://docs.djangoproject.com/en/stable/',
    practiceLinks: [
      { label: 'GeeksforGeeks Python', url: 'https://www.geeksforgeeks.org/python-programming-language-tutorial/' },
      { label: 'W3Schools Python & Django', url: 'https://www.w3schools.com/django/' },
      { label: 'HackerRank Python', url: 'https://www.hackerrank.com/domains/python' },
    ],
    certLinks: [
      { label: 'IIT Bombay Spoken Tutorial Python', url: 'https://spoken-tutorial.org/' },
      { label: 'AICTE EduSkills Python Full Stack', url: 'https://internship.aicte-india.org/' },
      { label: 'Cisco Python Essentials', url: 'https://www.netacad.com/courses/python-essentials-1' },
    ],
    paidCertLinks: [
      { label: 'Coursera • Meta Back-End (Django)', url: 'https://www.coursera.org/professional-certificates/meta-back-end-developer' },
      { label: 'Udemy • Python & Django Full Stack', url: 'https://www.udemy.com/topic/django/' },
    ],
  },

  // PHP Full Stack
  {
    domain: 'PHP Full Stack',
    title: 'PHP 8, Laravel & MySQL Web Engineering',
    topics: ['Modern PHP 8 & Composer', 'Laravel MVC & Eloquent ORM', 'Blade Templates / Vue', 'MySQL Joins & Auth'],
    project: 'Build a multi-user portal with Laravel routing, PDO/Eloquent queries, and responsive Blade UI.',
    url: 'https://laravel.com/docs',
    practiceLinks: [
      { label: 'W3Schools PHP', url: 'https://www.w3schools.com/php/' },
      { label: 'GeeksforGeeks PHP', url: 'https://www.geeksforgeeks.org/php-tutorial/' },
      { label: 'SQLZoo MySQL Practice', url: 'https://sqlzoo.net/' },
    ],
    certLinks: [
      { label: 'IIT Bombay Spoken Tutorial PHP & MySQL', url: 'https://spoken-tutorial.org/' },
      { label: 'Infosys Springboard Web Dev', url: 'https://infyspringboard.onwingspan.com/' },
      { label: 'Reliance Foundation Skilling', url: 'https://www.rfskillingacademy.com/' },
    ],
    paidCertLinks: [
      { label: 'Coursera • Web Apps in PHP (UMich)', url: 'https://www.coursera.org/specializations/web-applications' },
      { label: 'Udemy • Laravel Mastery', url: 'https://www.udemy.com/topic/laravel/' },
    ],
  },

  // Java Full Stack
  {
    domain: 'Java Full Stack',
    title: 'Java, Spring Boot & Microservices Stack',
    topics: ['Core Java & Collections', 'Spring Boot REST & JPA', 'Hibernate ORM', 'React / Angular Frontend'],
    project: 'Create a banking or inventory REST service in Spring Boot backed by PostgreSQL and React UI.',
    url: 'https://spring.io/guides',
    practiceLinks: [
      { label: 'GeeksforGeeks Java', url: 'https://www.geeksforgeeks.org/java/' },
      { label: 'W3Schools Java', url: 'https://www.w3schools.com/java/' },
      { label: 'HackerRank Java', url: 'https://www.hackerrank.com/domains/java' },
    ],
    certLinks: [
      { label: 'Infosys Springboard Java', url: 'https://infyspringboard.onwingspan.com/' },
      { label: 'IIT Bombay Spoken Tutorial Java', url: 'https://spoken-tutorial.org/' },
      { label: 'Oracle Dev Gym Free', url: 'https://devgym.oracle.com/' },
    ],
    paidCertLinks: [
      { label: 'Coursera • Java FullStack (Board Infinity)', url: 'https://www.coursera.org/specializations/java-fullstack' },
      { label: 'Oracle Certified Java SE Exam', url: 'https://education.oracle.com/java-se-17-developer/pexam_1Z0-829' },
    ],
  },

  // Frontend & UI
  {
    domain: 'Frontend & UI',
    title: 'HTML5, CSS3, TypeScript & Tailwind Systems',
    topics: ['Semantic HTML & Accessibility', 'Tailwind Responsive Grids', 'TypeScript Generics', 'Next.js'],
    project: 'Build a dual-theme accessible design system with typed frontend state.',
    url: 'https://tailwindcss.com/docs',
    practiceLinks: [
      { label: 'W3Schools HTML/CSS/TS', url: 'https://www.w3schools.com/typescript/' },
      { label: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
      { label: 'freeCodeCamp Responsive Web', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' },
    ],
    certLinks: [
      { label: 'freeCodeCamp Responsive Web Cert', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/' },
      { label: 'Reliance Foundation Frontend', url: 'https://www.rfskillingacademy.com/' },
    ],
    paidCertLinks: [
      { label: 'Coursera • Google UX Design', url: 'https://www.coursera.org/professional-certificates/google-ux-design' },
      { label: 'Udemy • TypeScript & Tailwind', url: 'https://www.udemy.com/topic/typescript/' },
    ],
  },

  // AI & Data
  {
    domain: 'AI & Data',
    title: 'Machine Learning, SQL & Generative AI / RAG',
    topics: ['Pandas & Scikit-learn', 'SQL Analytics', 'Embeddings & RAG', 'LLM Prompt Evaluation'],
    project: 'Build a grounded document Q&A assistant and analytical dashboard.',
    url: 'https://python.langchain.com/docs/introduction/',
    practiceLinks: [
      { label: 'Kaggle Practice Competitions', url: 'https://www.kaggle.com/learn' },
      { label: 'GeeksforGeeks Machine Learning', url: 'https://www.geeksforgeeks.org/machine-learning/' },
      { label: 'W3Schools SQL & Data Science', url: 'https://www.w3schools.com/sql/' },
    ],
    certLinks: [
      { label: 'Kaggle Free Micro-Certificates', url: 'https://www.kaggle.com/learn' },
      { label: 'Infosys Springboard AI & Data', url: 'https://infyspringboard.onwingspan.com/' },
      { label: 'IBM SkillsBuild AI', url: 'https://skillsbuild.org/' },
    ],
    paidCertLinks: [
      { label: 'Coursera • DeepLearning.AI ML Spec.', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
      { label: 'Coursera • Google Data Analytics', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' },
    ],
  },

  // Cloud, Networking & Cyber
  {
    domain: 'Cloud & Security',
    title: 'Docker, AWS Cloud, Networking & Cybersecurity',
    topics: ['Docker & Kubernetes', 'AWS IAM & S3', 'TCP/IP & DNS', 'OWASP & PKCE Security'],
    project: 'Containerize a multi-service web app and automate CI/CD security checks.',
    url: 'https://docs.docker.com/get-started/',
    practiceLinks: [
      { label: 'GeeksforGeeks Computer Networks', url: 'https://www.geeksforgeeks.org/computer-network-tutorials/' },
      { label: 'OverTheWire / Bandit Linux', url: 'https://overthewire.org/wargames/' },
      { label: 'Roadmap.sh DevOps', url: 'https://roadmap.sh/devops' },
    ],
    certLinks: [
      { label: 'Cisco Networking & Cyber Free', url: 'https://www.netacad.com/cybersecurity' },
      { label: 'AWS Skill Builder Free', url: 'https://skillbuilder.aws/' },
      { label: 'AICTE EduSkills Cloud / Cyber', url: 'https://internship.aicte-india.org/' },
    ],
    paidCertLinks: [
      { label: 'AWS Certified Cloud Practitioner', url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/' },
      { label: 'Coursera • Google Cybersecurity', url: 'https://www.coursera.org/professional-certificates/google-cybersecurity' },
    ],
  },
];

const DOMAINS = [
  'All',
  'Full-Stack MERN',
  'Python Full Stack',
  'PHP Full Stack',
  'Java Full Stack',
  'Frontend & UI',
  'AI & Data',
  'Cloud & Security',
];

export default function CoursesView({ onTakeAssessment }) {
  const [selectedDomain, setSelectedDomain] = useState('All');

  const filtered =
    selectedDomain === 'All'
      ? DOMAIN_COURSES
      : DOMAIN_COURSES.filter((c) => c.domain === selectedDomain);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Courses, Practice &amp; Certifications
          </h1>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
            Learn across MERN, Python, PHP &amp; Java Full Stack, AI, and Cloud with free practice arenas plus free &amp; paid verified certifications
          </p>
        </div>

        <button
          type="button"
          onClick={onTakeAssessment}
          className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-semibold shadow-sm self-start"
        >
          <span>Test Knowledge in Quiz</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Domain Filter */}
      <div className="flex flex-wrap gap-1.5">
        {DOMAINS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setSelectedDomain(d)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              selectedDomain === d
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((course) => (
          <div
            key={course.title}
            className="studio-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 hover:border-indigo-400/50 transition-colors"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                  {course.domain}
                </span>
              </div>

              <div className="flex items-start space-x-2.5">
                <BookOpen className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-snug">
                  {course.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {course.topics.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] text-zinc-700 dark:text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 flex items-start space-x-2 text-[11px] text-zinc-700 dark:text-zinc-300">
                <FolderGit2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>{course.project}</span>
              </div>

              {/* Free Practice Platforms */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  <Code2 className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Free Practice Platforms</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {course.practiceLinks.map((p) => (
                    <a
                      key={p.label}
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/20 text-[11px] font-medium text-sky-700 dark:text-sky-300 transition-colors"
                    >
                      <span>{p.label}</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Free Certifications */}
              <div className="space-y-1.5">
                <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  <Award className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Free Certificate Courses</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {course.certLinks.map((c) => (
                    <a
                      key={c.label}
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 transition-colors"
                    >
                      <span>{c.label}</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Paid Verified Certifications */}
              {course.paidCertLinks?.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    <BadgeDollarSign className="w-3.5 h-3.5 text-amber-500" />
                    <span>Paid Verified Certificates</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {course.paidCertLinks.map((c) => (
                      <a
                        key={c.label}
                        href={c.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 text-[11px] font-medium text-amber-700 dark:text-amber-300 transition-colors"
                      >
                        <span>{c.label}</span>
                        <span className="text-[9px] font-bold uppercase px-1 py-0.2 rounded bg-amber-500/20">
                          Paid
                        </span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80 flex items-center justify-between">
              <a
                href={course.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                <span>Official Documentation</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
