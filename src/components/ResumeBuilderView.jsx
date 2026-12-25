import React, { useState, useEffect } from 'react';
import {
  Save,
  Download,
  Plus,
  Trash2,
  Sparkles,
  Wand2,
  CheckCircle2,
  FolderOpen,
  Phone,
  Mail,
  Linkedin,
  Github,
  MapPin,
  Loader2,
  Camera,
  X,
  ShieldCheck,
} from 'lucide-react';
import {
  fetchResumeDrafts,
  saveResumeDraft,
  deleteResumeDraft,
  aiAssistResume,
} from '../services/api';
import { downloadResumePdf } from '../utils/resumePdf';
import { COUNTRY_DIAL_CODES } from '../data/countryCodes';

const EMPTY_DRAFT = {
  title: 'My Resume',
  pdfName: 'resume',
  template: 'classic',
  personal: {
    fullName: '',
    headline: 'Software Engineer',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    photo: '',
    showAvatar: true,
  },
  summary:
    'Detail-oriented Software Engineering graduate focused on building responsive web applications, reliable REST APIs, and maintainable cloud-backed services.',
  skillGroups: [
    { category: 'Programming Languages', items: 'JavaScript, Python, Java, SQL' },
    { category: 'Frontend', items: 'React.js, HTML5, CSS3, Tailwind CSS' },
    { category: 'Backend & APIs', items: 'Node.js, Express.js, REST APIs' },
    { category: 'Databases & Tools', items: 'MongoDB, PostgreSQL, Git, GitHub, Postman' },
  ],
  experience: [],
  projects: [
    {
      name: 'TaskFlow Team Workspace',
      date: 'January 2026',
      tech: 'React.js, Node.js, MongoDB, Tailwind CSS',
      description:
        'Built a collaborative Kanban task tracker with filtered boards and role-based permissions.\nImproved API response performance using indexed MongoDB queries and server-side pagination.',
    },
    {
      name: 'Smart Expense Ledger',
      date: 'August 2025',
      tech: 'Python, Flask, PostgreSQL, Chart.js',
      description:
        'Engineered a personal budget manager that categorizes monthly transactions automatically.\nAdded interactive category breakdown charts and one-click CSV report exports.',
    },
  ],
  education: [
    {
      institution: 'National Institute of Technology',
      year: '2022 - 2026',
      degree: 'B.Tech in Information Technology (CGPA - 8.4/10)',
      location: 'Bengaluru, India',
    },
  ],
  certifications: [
    {
      title: 'Cloud Practitioner Foundations',
      date: 'October 2025',
      description:
        'Completed hands-on cloud fundamentals training covering compute, storage, networking, and CI/CD.',
    },
  ],
  languages: [
    { name: 'English', level: 'Fluent', score: 5 },
    { name: 'Hindi', level: 'Conversational', score: 4 },
  ],
  additionalInfo: [
    { title: 'Interests & Activities', detail: 'Hackathons, Open-Source Contributions, Technical Writing' },
  ],
};

const FULL_STACK_PRESETS = {
  MERN: [
    { category: 'Programming Languages', items: 'JavaScript, TypeScript, HTML5, CSS3' },
    { category: 'Front End', items: 'React.js, Redux, Tailwind CSS' },
    { category: 'Back End', items: 'Node.js, Express.js, REST APIs' },
    { category: 'Databases & Tools', items: 'MongoDB, Mongoose, Git, GitHub, Docker' },
  ],
  'Python Full Stack': [
    { category: 'Programming Languages', items: 'Python, JavaScript, SQL, HTML5, CSS3' },
    { category: 'Python Backend', items: 'Django, FastAPI, Flask, REST APIs' },
    { category: 'Front End', items: 'React.js, Tailwind CSS' },
    { category: 'Databases & Tools', items: 'PostgreSQL, MySQL, Redis, Docker, Git' },
  ],
  'PHP Full Stack': [
    { category: 'Programming Languages', items: 'PHP 8+, JavaScript, SQL, HTML5, CSS3' },
    { category: 'Backend & Frameworks', items: 'Laravel, Symfony, Composer, REST APIs' },
    { category: 'Front End', items: 'Blade, Vue.js / React.js, Tailwind CSS, Bootstrap' },
    { category: 'Databases & Servers', items: 'MySQL, PostgreSQL, Apache / Nginx, Git' },
  ],
  'Java Full Stack': [
    { category: 'Programming Languages', items: 'Java, JavaScript, TypeScript, SQL' },
    { category: 'Backend & Frameworks', items: 'Spring Boot, Hibernate / JPA, Microservices' },
    { category: 'Front End', items: 'React.js / Angular, HTML5, CSS3, Tailwind CSS' },
    { category: 'Databases & Tools', items: 'MySQL, PostgreSQL, Maven, Docker, Git' },
  ],
};

function parseBullets(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.replace(/^\s*[•\-*]\s*/, '').trim())
    .filter(Boolean);
}

function normalizeUrl(url) {
  if (!url) return '#';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

const SORTED_DIAL_CODES = [...COUNTRY_DIAL_CODES].sort((a, b) => b.code.length - a.code.length);

function splitPhoneValue(rawPhone, fallbackCode = '+91') {
  const val = String(rawPhone || '').trim();
  if (!val) return { dialCode: fallbackCode, localNumber: '' };
  for (const item of SORTED_DIAL_CODES) {
    if (val === item.code || val.startsWith(`${item.code} `) || val.startsWith(`${item.code}-`)) {
      return {
        dialCode: item.code,
        localNumber: val.slice(item.code.length).replace(/^[\s-]+/, ''),
      };
    }
  }
  return { dialCode: fallbackCode, localNumber: val };
}

export default function ResumeBuilderView({
  user,
  onSendToAts,
  atsContext,
  onClearAtsContext,
}) {
  const [drafts, setDrafts] = useState([]);
  const [form, setForm] = useState({
    ...EMPTY_DRAFT,
    personal: {
      ...EMPTY_DRAFT.personal,
      fullName: user?.name || '',
      email: user?.email || '',
      headline: user?.targetRole || 'Full Stack Developer',
    },
  });
  const [saving, setSaving] = useState(false);
  const [aiBusyKey, setAiBusyKey] = useState('');
  const [notice, setNotice] = useState('');
  const [summaryVariation, setSummaryVariation] = useState(0);
  const [summaryHistory, setSummaryHistory] = useState([]);
  const [phoneDialCode, setPhoneDialCode] = useState('+91');

  const loadDrafts = async () => {
    try {
      const res = await fetchResumeDrafts();
      setDrafts(res.resumes || []);
    } catch {
      // Ignore if offline
    }
  };

  useEffect(() => {
    loadDrafts();
  }, []);

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const handleApplyAtsProfileAndSkills = () => {
    if (!atsContext) return;
    const ep = atsContext.extractedProfile || {};
    const missing = (atsContext.missingSkills || []).slice(0, 8);
    const existingLower = new Set(flattenedSkills.map((s) => s.toLowerCase()));
    const newMissing = missing.filter((s) => !existingLower.has(s.toLowerCase()));

    setForm((prev) => {
      const updatedGroups = [...prev.skillGroups];
      if (newMissing.length > 0) {
        const idx = updatedGroups.findIndex((g) => /ats|target/i.test(g.category));
        if (idx >= 0) {
          updatedGroups[idx] = {
            ...updatedGroups[idx],
            items: `${updatedGroups[idx].items ? `${updatedGroups[idx].items}, ` : ''}${newMissing.join(', ')}`,
          };
        } else {
          updatedGroups.push({
            category: 'ATS Target Skills',
            items: newMissing.join(', '),
          });
        }
      }

      return {
        ...prev,
        personal: {
          ...prev.personal,
          fullName: prev.personal.fullName || ep.fullName || user?.name || '',
          headline: atsContext.roleTitle || prev.personal.headline,
          email: prev.personal.email || ep.email || user?.email || '',
          phone: prev.personal.phone || ep.phone || '',
          linkedin: prev.personal.linkedin || ep.linkedin || '',
          github: prev.personal.github || ep.github || '',
        },
        summary: ep.suggestedSummary || prev.summary,
        skillGroups: updatedGroups,
      };
    });

    showNotice('Applied ATS summary, profile details & missing target skills ✨');
  };

  const flattenedSkills = (form.skillGroups || [])
    .flatMap((g) =>
      String(g.items || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    );

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveResumeDraft({
        title: form.title || 'My Resume',
        template: form.template,
        personal: form.personal,
        summary: form.summary,
        skills: flattenedSkills,
        skillGroups: form.skillGroups,
        experience: form.experience,
        education: form.education,
        projects: form.projects,
        certifications: form.certifications,
        languages: form.languages,
        additionalInfo: form.additionalInfo,
      });
      await loadDrafts();
      showNotice('Resume saved to My Resumes ✨');
    } catch (err) {
      showNotice(err.message || 'Could not save resume');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteResumeDraft(id);
      setDrafts((prev) => prev.filter((d) => (d._id || d.id) !== id));
      showNotice('Draft deleted');
    } catch {
      // Ignore
    }
  };

  const handleLoadDraft = (d) => {
    const loadedSkillGroups =
      Array.isArray(d.skillGroups) && d.skillGroups.length > 0
        ? d.skillGroups
        : Array.isArray(d.skills) && d.skills.length > 0
          ? [{ category: 'Technical Skills', items: d.skills.join(', ') }]
          : EMPTY_DRAFT.skillGroups;

    setForm({
      title: d.title || 'Saved Resume',
      pdfName: d.pdfName || 'resume',
      template: d.template || 'classic',
      personal: { ...EMPTY_DRAFT.personal, ...(d.personal || {}) },
      summary: d.summary || '',
      skillGroups: loadedSkillGroups,
      experience: Array.isArray(d.experience) ? d.experience : [],
      education: d.education?.length ? d.education : EMPTY_DRAFT.education,
      projects: d.projects?.length ? d.projects : EMPTY_DRAFT.projects,
      certifications: Array.isArray(d.certifications)
        ? d.certifications
        : EMPTY_DRAFT.certifications,
      languages: Array.isArray(d.languages) ? d.languages : EMPTY_DRAFT.languages,
      additionalInfo: Array.isArray(d.additionalInfo)
        ? d.additionalInfo
        : EMPTY_DRAFT.additionalInfo,
    });
    showNotice(`Loaded "${d.title}"`);
  };

  const handleAiSummary = async () => {
    setAiBusyKey('summary');
    try {
      const nextVar = summaryVariation;
      const targetRole = (form.personal.headline || 'Software Developer').trim();
      const res = await aiAssistResume({
        action: 'summary',
        payload: {
          headline: targetRole,
          personal: { headline: targetRole },
          variation: nextVar,
          previousSummaries: summaryHistory,
          targetOnly: true,
        },
      });
      if (res.text) {
        setForm((p) => ({ ...p, summary: res.text }));
        setSummaryVariation((v) => v + 1);
        setSummaryHistory((prev) =>
          prev.includes(res.text) ? prev : [...prev.slice(-7), res.text]
        );
        const engineTag = 'Target Role AI';
        showNotice(`${engineTag} generated variation #${nextVar + 1} for ${targetRole} ✨`);
      }
    } catch (err) {
      showNotice(err.message || 'Could not generate AI summary');
    } finally {
      setAiBusyKey('');
    }
  };

  const handleAiSuggestSkills = async () => {
    setAiBusyKey('skills');
    try {
      const res = await aiAssistResume({
        action: 'skills',
        payload: { headline: form.personal.headline || form.title },
      });
      if (Array.isArray(res.skillGroups) && res.skillGroups.length > 0) {
        setForm((p) => ({ ...p, skillGroups: res.skillGroups }));
        showNotice(`AI suggested skills for ${form.personal.headline || 'your target role'} ✨`);
      }
    } catch (err) {
      showNotice(err.message || 'Could not suggest skills');
    } finally {
      setAiBusyKey('');
    }
  };

  const handleAiEnhanceBullets = async (section, idx, item) => {
    const busyId = `${section}-${idx}`;
    setAiBusyKey(busyId);
    try {
      const title =
        section === 'projects'
          ? item.name
          : section === 'certifications'
            ? item.title
            : `${item.role} at ${item.company}`;
      const draftText = section === 'experience' ? item.bullets : item.description;

      const res = await aiAssistResume({
        action: 'bullets',
        payload: {
          itemType:
            section === 'projects'
              ? 'project'
              : section === 'certifications'
                ? 'certification'
                : 'experience',
          title,
          tech: item.tech || '',
          draftText,
        },
      });

      if (res.text) {
        setForm((p) => {
          const copy = [...p[section]];
          copy[idx] =
            section === 'experience'
              ? { ...copy[idx], bullets: res.text }
              : { ...copy[idx], description: res.text };
          return { ...p, [section]: copy };
        });
        showNotice('AI polished bullet points ✨');
      }
    } catch (err) {
      showNotice(err.message || 'Could not polish bullet points');
    } finally {
      setAiBusyKey('');
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showNotice('Please select an image smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((p) => ({
        ...p,
        personal: { ...p.personal, photo: String(reader.result || ''), showAvatar: true },
      }));
      showNotice('Profile photo added ✨');
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadPdf = () => {
    try {
      downloadResumePdf(form);
      const outName = (form.pdfName || 'resume').trim().replace(/\.pdf$/i, '') || 'resume';
      showNotice(`Downloaded ${outName}.pdf ✨`);
    } catch (err) {
      showNotice(err.message || 'PDF download failed. Please try again.');
    }
  };

  const buildPlainTextResume = () => {
    const p = form.personal;
    return [
      `${p.fullName || 'Your Name'}`,
      `${p.headline || ''}`,
      `${[p.phone, p.email, p.linkedin, p.github, p.location].filter(Boolean).join(' | ')}`,
      '',
      'SUMMARY',
      form.summary || '',
      '',
      'SKILLS',
      ...form.skillGroups
        .filter((g) => g.category || g.items)
        .map((g) => `${g.category}: ${g.items}`),
      '',
      ...(form.experience.length > 0
        ? [
            'EXPERIENCE',
            ...form.experience.map((e) => `${e.role} | ${e.company} | ${e.period}\n${e.bullets}`),
            '',
          ]
        : []),
      'PROJECTS',
      ...form.projects.map((pr) => `${pr.name} | ${pr.date || ''}\n${pr.tech}\n${pr.description}`),
      '',
      'EDUCATION',
      ...form.education.map(
        (ed) => `${ed.institution} | ${ed.year}\n${ed.degree} | ${ed.location || ''}`
      ),
      '',
      ...(form.certifications.length > 0
        ? [
            'CERTIFICATIONS',
            ...form.certifications.map((c) => `${c.title} | ${c.date || ''}\n${c.description}`),
          ]
        : []),
    ].join('\n');
  };

  const serifPaperStyle =
    form.template === 'classic'
      ? {
          fontFamily:
            '"Latin Modern Roman", "Computer Modern Serif", Georgia, Cambria, "Times New Roman", Times, serif',
        }
      : undefined;

  const inputClass =
    'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-indigo-500';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
            📝 Resume Builder
          </h1>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
            Use AI to write summaries and bullets, save drafts, and download a crisp PDF resume
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-800 hover:bg-zinc-800 dark:hover:bg-zinc-700 text-white text-xs font-semibold transition-colors shadow-sm"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Saving...' : 'Save Draft'}</span>
          </button>

          <button
            type="button"
            onClick={() => onSendToAts(buildPlainTextResume(), form.personal.headline)}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Check ATS Score</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="w-4 h-4" />
          <span>{notice}</span>
        </div>
      )}

      {/* AI ATS Fix Assistant Panel (shown when directed from Resume Checker) */}
      {atsContext && (
        <div className="studio-card rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-indigo-600/10 via-violet-600/10 to-amber-500/10 border border-indigo-500/25 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>ATS Audit Active</span>
                </span>
                <span className="text-xs font-bold text-zinc-900 dark:text-white">
                  Target: {atsContext.roleTitle} (Current Score: {atsContext.overallScore}/100)
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                {atsContext.missingSkills?.length || 0} missing role skills •{' '}
                {atsContext.grammarIssues?.length || 0} grammar/punctuation notes •{' '}
                {atsContext.bulletRewrites?.length || 0} bullet rewrite suggestions ready to apply.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleApplyAtsProfileAndSkills}
                className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Apply AI Summary &amp; Missing Skills</span>
              </button>
              {onClearAtsContext && (
                <button
                  type="button"
                  onClick={onClearAtsContext}
                  className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-zinc-800/60"
                  title="Dismiss ATS suggestions"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {(atsContext.recommendations || []).length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
              {atsContext.recommendations.slice(0, 4).map((rec, i) => (
                <div
                  key={i}
                  className="px-3 py-2 rounded-xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 text-[11px]"
                >
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 mr-1.5">
                    [{rec.category}]
                  </span>
                  <span className="text-zinc-800 dark:text-zinc-200 font-medium">{rec.title}</span>
                </div>
              ))}
            </div>
          )}

          {(atsContext.grammarIssues || []).length > 0 && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] space-y-1">
              <div className="font-bold text-amber-700 dark:text-amber-300">
                Top Grammar &amp; Spelling Fixes from Scan:
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-zinc-700 dark:text-zinc-300">
                {atsContext.grammarIssues.slice(0, 3).map((g) => (
                  <span key={g.id}>
                    <span className="line-through text-rose-600 dark:text-rose-400">{g.found}</span>
                    {' → '}
                    <span className="font-semibold text-emerald-700 dark:text-emerald-300">{g.suggestion}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Saved Drafts Strip */}
      {drafts.length > 0 && (
        <div className="studio-card rounded-2xl p-4">
          <div className="flex items-center space-x-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-3">
            <FolderOpen className="w-4 h-4 text-indigo-500" />
            <span>My Saved Resumes ({drafts.length})</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {drafts.map((d) => {
              const id = d._id || d.id;
              return (
                <div
                  key={id}
                  className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => handleLoadDraft(d)}
                    className="font-medium text-zinc-800 dark:text-zinc-200 hover:text-indigo-500"
                  >
                    {d.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(id)}
                    className="text-zinc-400 hover:text-rose-500"
                    title="Delete draft"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Split Editor + Live Paper Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form Editor */}
        <div className="lg:col-span-5 studio-card rounded-2xl p-5 space-y-5 max-h-[880px] overflow-y-auto">
          {/* Privacy & Encryption Notice */}
          <div className="flex items-start space-x-2.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-[11px] text-emerald-800 dark:text-emerald-200 leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
            <span>
              <strong>Encrypted &amp; Private:</strong> Your personal details and resume data are encrypted and isolated to your account—never exposed to anyone or used to train public AI models.
            </span>
          </div>

          {/* Resume Name, PDF Filename & Template Style */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Draft Title
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="w-full bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                PDF File Name
              </label>
              <div className="flex items-center bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden focus-within:border-indigo-500">
                <input
                  type="text"
                  value={form.pdfName ?? 'resume'}
                  onChange={(e) => setForm((p) => ({ ...p, pdfName: e.target.value }))}
                  placeholder="resume"
                  className="w-full bg-transparent px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none"
                />
                <span className="pr-2.5 text-[11px] font-mono text-zinc-400 select-none">
                  .pdf
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                Layout Style
              </label>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs">
                {[
                  { id: 'classic', label: 'Classic Serif' },
                  { id: 'modern', label: 'Modern Two-Col' },
                ].map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, template: tpl.id }))}
                    className={`py-1.5 rounded-lg font-medium transition-all ${
                      form.template === tpl.id
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm'
                        : 'text-zinc-500'
                    }`}
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Personal Details */}
          <div className="space-y-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Header &amp; Contact
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                ['fullName', 'Full Name'],
                ['phone', 'Phone Number (All Countries)'],
                ['email', 'Email Address'],
                ['linkedin', 'LinkedIn URL'],
                ['github', 'GitHub URL'],
                ['location', 'Location (City, Country)'],
                ['headline', 'Target Role (for AI & ATS)'],
              ].map(([key, label]) => {
                if (key === 'phone') {
                  const { dialCode, localNumber } = splitPhoneValue(form.personal.phone, phoneDialCode);
                  return (
                    <div key={key}>
                      <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                        {label}
                      </label>
                      <div className="flex gap-1.5">
                        <select
                          aria-label="Country Dial Code"
                          value={dialCode}
                          onChange={(e) => {
                            const nextCode = e.target.value;
                            setPhoneDialCode(nextCode);
                            setForm((p) => ({
                              ...p,
                              personal: {
                                ...p.personal,
                                phone: localNumber ? `${nextCode} ${localNumber}` : nextCode,
                              },
                            }));
                          }}
                          className="w-28 sm:w-32 bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl px-2 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500 flex-shrink-0"
                        >
                          {COUNTRY_DIAL_CODES.map((c) => (
                            <option key={`${c.iso}-${c.code}`} value={c.code}>
                              {c.iso} ({c.code}) — {c.name}
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          placeholder="Phone number"
                          value={localNumber}
                          onChange={(e) => {
                            const num = e.target.value;
                            setForm((p) => ({
                              ...p,
                              personal: {
                                ...p.personal,
                                phone: num.trim() ? `${dialCode} ${num.trimStart()}` : '',
                              },
                            }));
                          }}
                          className="flex-1 min-w-0 bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={key} className={key === 'headline' ? 'sm:col-span-2' : ''}>
                    <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={form.personal[key] || ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setForm((p) => ({
                          ...p,
                          personal: { ...p.personal, [key]: val },
                        }));
                        if (key === 'headline') {
                          setSummaryHistory([]);
                          setSummaryVariation(0);
                        }
                      }}
                      className="w-full bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                );
              })}
            </div>

            {form.template === 'modern' && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex items-center space-x-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.personal.showAvatar !== false}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          personal: { ...p.personal, showAvatar: e.target.checked },
                        }))
                      }
                      className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>Show Photo / Initials Circle (Optional)</span>
                  </label>

                  {form.personal.showAvatar !== false && (
                    <div className="flex items-center space-x-2">
                      <label className="cursor-pointer inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300 transition-colors">
                        <Camera className="w-3.5 h-3.5" />
                        <span>{form.personal.photo ? 'Change Photo' : 'Upload Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                      {form.personal.photo && (
                        <button
                          type="button"
                          onClick={() =>
                            setForm((p) => ({
                              ...p,
                              personal: { ...p.personal, photo: '' },
                            }))
                          }
                          className="inline-flex items-center space-x-1 px-2 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                        >
                          <X className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* AI-Assisted Target-Only Summary (Unlimited Variations) */}
          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Summary (Target Role Focus)
                </label>
                <span className="text-[10px] text-zinc-400">
                  Focused strictly on: {form.personal.headline || 'Target Role'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleAiSummary}
                disabled={aiBusyKey === 'summary'}
                className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300 transition-colors disabled:opacity-50"
              >
                {aiBusyKey === 'summary' ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Wand2 className="w-3 h-3" />
                )}
                <span>
                  {aiBusyKey === 'summary'
                    ? 'Writing...'
                    : summaryHistory.length > 0
                      ? `Generate Another (#${summaryVariation + 1})`
                      : 'AI Generate Summary'}
                </span>
              </button>
            </div>
            <textarea
              rows={3}
              value={form.summary}
              onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
              placeholder="Write 2-3 crisp lines or click AI Generate Summary as many times as you like..."
              className="w-full bg-slate-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl p-2.5 text-xs text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-indigo-500 resize-none"
            />
            {summaryHistory.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] text-zinc-500">Generated versions:</span>
                {summaryHistory.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, summary: item }))}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition-colors ${
                      form.summary === item
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-indigo-400'
                    }`}
                  >
                    v{idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Categorized Skills + AI Suggest */}
          <div className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Skills
              </h3>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleAiSuggestSkills}
                  disabled={aiBusyKey === 'skills'}
                  className="inline-flex items-center space-x-1 px-2 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300 disabled:opacity-50"
                >
                  {aiBusyKey === 'skills' ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Wand2 className="w-3 h-3" />
                  )}
                  <span>AI Suggest</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      skillGroups: [...p.skillGroups, { category: '', items: '' }],
                    }))
                  }
                  className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-medium text-zinc-500">Full-Stack Presets:</span>
              {Object.entries(FULL_STACK_PRESETS).map(([presetName, groups]) => (
                <button
                  key={presetName}
                  type="button"
                  onClick={() => {
                    setForm((p) => ({ ...p, skillGroups: groups }));
                    showNotice(`Applied ${presetName} skill set`);
                  }}
                  className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-900 hover:bg-indigo-500/15 border border-zinc-200 dark:border-zinc-800 text-[10px] font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  {presetName}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {form.skillGroups.map((sg, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    placeholder="Category (e.g. Front End)"
                    value={sg.category}
                    onChange={(e) => {
                      const next = [...form.skillGroups];
                      next[idx] = { ...sg, category: e.target.value };
                      setForm((p) => ({ ...p, skillGroups: next }));
                    }}
                    className={`w-2/5 ${inputClass}`}
                  />
                  <input
                    placeholder="Comma separated skills"
                    value={sg.items}
                    onChange={(e) => {
                      const next = [...form.skillGroups];
                      next[idx] = { ...sg, items: e.target.value };
                      setForm((p) => ({ ...p, skillGroups: next }));
                    }}
                    className={`flex-1 ${inputClass}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        skillGroups: p.skillGroups.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-zinc-400 hover:text-rose-500 p-1"
                    title="Remove row"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {form.template === 'modern' && (
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="inline-flex items-center space-x-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.personal.showAvatar !== false}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          personal: { ...p.personal, showAvatar: e.target.checked },
                        }))
                      }
                      className="rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>Show Photo / Initials Circle (Optional)</span>
                  </label>

                  {form.personal.showAvatar !== false && (
                    <div className="flex items-center space-x-2">
                      <label className="cursor-pointer inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/25 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300 transition-colors">
                        <Camera className="w-3.5 h-3.5" />
                        <span>{form.personal.photo ? 'Change Photo' : 'Upload Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                      {form.personal.photo && (
                        <button
                          type="button"
                          onClick={() =>
                            setForm((p) => ({
                              ...p,
                              personal: { ...p.personal, photo: '' },
                            }))
                          }
                          className="inline-flex items-center space-x-1 px-2 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                        >
                          <X className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Projects */}
          <div className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Projects
              </h3>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    projects: [
                      ...p.projects,
                      { name: '', date: '', tech: '', description: '' },
                    ],
                  }))
                }
                className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            </div>

            {form.projects.map((pr, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    placeholder="Project Title"
                    value={pr.name}
                    onChange={(e) => {
                      const next = [...form.projects];
                      next[idx] = { ...pr, name: e.target.value };
                      setForm((p) => ({ ...p, projects: next }));
                    }}
                    className={`flex-1 ${inputClass}`}
                  />
                  <input
                    placeholder="Month Year"
                    value={pr.date || ''}
                    onChange={(e) => {
                      const next = [...form.projects];
                      next[idx] = { ...pr, date: e.target.value };
                      setForm((p) => ({ ...p, projects: next }));
                    }}
                    className={`w-1/3 ${inputClass}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        projects: p.projects.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-zinc-400 hover:text-rose-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  placeholder="Tech Stack (italic line, e.g. HTML5, CSS, React.js)"
                  value={pr.tech}
                  onChange={(e) => {
                    const next = [...form.projects];
                    next[idx] = { ...pr, tech: e.target.value };
                    setForm((p) => ({ ...p, projects: next }));
                  }}
                  className={`w-full ${inputClass}`}
                />
                <div className="space-y-1">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleAiEnhanceBullets('projects', idx, pr)}
                      disabled={aiBusyKey === `projects-${idx}`}
                      className="inline-flex items-center space-x-1 text-[10px] font-semibold text-indigo-600 dark:text-indigo-300 hover:underline disabled:opacity-50"
                    >
                      {aiBusyKey === `projects-${idx}` ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Wand2 className="w-3 h-3" />
                      )}
                      <span>AI Polish Bullets</span>
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Bullet points (one per line)..."
                    value={pr.description}
                    onChange={(e) => {
                      const next = [...form.projects];
                      next[idx] = { ...pr, description: e.target.value };
                      setForm((p) => ({ ...p, projects: next }));
                    }}
                    className={`w-full resize-none ${inputClass}`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Education
              </h3>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    education: [
                      ...p.education,
                      { institution: '', year: '', degree: '', location: '' },
                    ],
                  }))
                }
                className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Education</span>
              </button>
            </div>

            {form.education.map((ed, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    placeholder="Institution / College"
                    value={ed.institution}
                    onChange={(e) => {
                      const next = [...form.education];
                      next[idx] = { ...ed, institution: e.target.value };
                      setForm((p) => ({ ...p, education: next }));
                    }}
                    className={`flex-1 ${inputClass}`}
                  />
                  <input
                    placeholder="Duration"
                    value={ed.year}
                    onChange={(e) => {
                      const next = [...form.education];
                      next[idx] = { ...ed, year: e.target.value };
                      setForm((p) => ({ ...p, education: next }));
                    }}
                    className={`w-2/5 ${inputClass}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        education: p.education.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-zinc-400 hover:text-rose-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    placeholder="Degree & CGPA / Score"
                    value={ed.degree}
                    onChange={(e) => {
                      const next = [...form.education];
                      next[idx] = { ...ed, degree: e.target.value };
                      setForm((p) => ({ ...p, education: next }));
                    }}
                    className={`col-span-2 ${inputClass}`}
                  />
                  <input
                    placeholder="Location"
                    value={ed.location || ''}
                    onChange={(e) => {
                      const next = [...form.education];
                      next[idx] = { ...ed, location: e.target.value };
                      setForm((p) => ({ ...p, education: next }));
                    }}
                    className={inputClass}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Certifications
              </h3>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    certifications: [
                      ...p.certifications,
                      { title: '', date: '', description: '' },
                    ],
                  }))
                }
                className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Certification</span>
              </button>
            </div>

            {form.certifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    placeholder="Certification / Virtual Internship"
                    value={cert.title}
                    onChange={(e) => {
                      const next = [...form.certifications];
                      next[idx] = { ...cert, title: e.target.value };
                      setForm((p) => ({ ...p, certifications: next }));
                    }}
                    className={`flex-1 ${inputClass}`}
                  />
                  <input
                    placeholder="Month Year"
                    value={cert.date || ''}
                    onChange={(e) => {
                      const next = [...form.certifications];
                      next[idx] = { ...cert, date: e.target.value };
                      setForm((p) => ({ ...p, certifications: next }));
                    }}
                    className={`w-1/3 ${inputClass}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        certifications: p.certifications.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-zinc-400 hover:text-rose-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleAiEnhanceBullets('certifications', idx, cert)}
                      disabled={aiBusyKey === `certifications-${idx}`}
                      className="inline-flex items-center space-x-1 text-[10px] font-semibold text-indigo-600 dark:text-indigo-300 hover:underline disabled:opacity-50"
                    >
                      {aiBusyKey === `certifications-${idx}` ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Wand2 className="w-3 h-3" />
                      )}
                      <span>AI Polish</span>
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Certification details (one bullet per line)..."
                    value={cert.description}
                    onChange={(e) => {
                      const next = [...form.certifications];
                      next[idx] = { ...cert, description: e.target.value };
                      setForm((p) => ({ ...p, certifications: next }));
                    }}
                    className={`w-full resize-none ${inputClass}`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Optional Work Experience */}
          <div className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Experience (Optional)
              </h3>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    experience: [
                      ...p.experience,
                      { role: '', company: '', period: '', bullets: '' },
                    ],
                  }))
                }
                className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Role</span>
              </button>
            </div>
            {form.experience.map((exp, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    placeholder="Role"
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...form.experience];
                      next[idx] = { ...exp, role: e.target.value };
                      setForm((p) => ({ ...p, experience: next }));
                    }}
                    className={`flex-1 ${inputClass}`}
                  />
                  <input
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...form.experience];
                      next[idx] = { ...exp, company: e.target.value };
                      setForm((p) => ({ ...p, experience: next }));
                    }}
                    className={`flex-1 ${inputClass}`}
                  />
                  <input
                    placeholder="Period"
                    value={exp.period}
                    onChange={(e) => {
                      const next = [...form.experience];
                      next[idx] = { ...exp, period: e.target.value };
                      setForm((p) => ({ ...p, experience: next }));
                    }}
                    className={`w-28 ${inputClass}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        experience: p.experience.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-zinc-400 hover:text-rose-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleAiEnhanceBullets('experience', idx, exp)}
                      disabled={aiBusyKey === `experience-${idx}`}
                      className="inline-flex items-center space-x-1 text-[10px] font-semibold text-indigo-600 dark:text-indigo-300 hover:underline disabled:opacity-50"
                    >
                      {aiBusyKey === `experience-${idx}` ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Wand2 className="w-3 h-3" />
                      )}
                      <span>AI Polish Bullets</span>
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Impact bullet points (one per line)..."
                    value={exp.bullets}
                    onChange={(e) => {
                      const next = [...form.experience];
                      next[idx] = { ...exp, bullets: e.target.value };
                      setForm((p) => ({ ...p, experience: next }));
                    }}
                    className={`w-full resize-none ${inputClass}`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Languages (with Proficiency Dots) */}
          <div className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Languages
              </h3>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    languages: [...(p.languages || []), { name: '', level: 'Intermediate', score: 3 }],
                  }))
                }
                className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Language</span>
              </button>
            </div>

            {(form.languages || []).map((lang, idx) => {
              const levelToScore = { Basic: 2, Intermediate: 3, Fluent: 5 };
              const normalizedLevel =
                lang.level === 'Basic' || lang.level === 'Intermediate' || lang.level === 'Fluent'
                  ? lang.level
                  : 'Intermediate';
              const activeDots = levelToScore[normalizedLevel] ?? lang.score ?? 3;

              return (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-2"
                >
                  <input
                    placeholder="Language (e.g. English)"
                    value={lang.name}
                    onChange={(e) => {
                      const next = [...(form.languages || [])];
                      next[idx] = { ...lang, name: e.target.value };
                      setForm((p) => ({ ...p, languages: next }));
                    }}
                    className={`flex-1 min-w-[90px] ${inputClass}`}
                  />
                  <select
                    value={normalizedLevel}
                    onChange={(e) => {
                      const nextLevel = e.target.value;
                      const nextScore = levelToScore[nextLevel] || 3;
                      const next = [...(form.languages || [])];
                      next[idx] = { ...lang, level: nextLevel, score: nextScore };
                      setForm((p) => ({ ...p, languages: next }));
                    }}
                    className={`w-32 ${inputClass}`}
                  >
                    <option value="Basic">Basic</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Fluent">Fluent</option>
                  </select>
                  <div
                    className="flex items-center space-x-1"
                    title={`${normalizedLevel} proficiency (${activeDots}/5)`}
                  >
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          dot <= activeDots
                            ? 'bg-sky-500'
                            : 'bg-zinc-300 dark:bg-zinc-700'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        languages: (p.languages || []).filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-zinc-400 hover:text-rose-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Additional Information / Custom Section */}
          <div className="space-y-2.5 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Additional Information
              </h3>
              <button
                type="button"
                onClick={() =>
                  setForm((p) => ({
                    ...p,
                    additionalInfo: [...(p.additionalInfo || []), { title: '', detail: '' }],
                  }))
                }
                className="inline-flex items-center space-x-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Section Item</span>
              </button>
            </div>

            {(form.additionalInfo || []).map((info, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <input
                    placeholder="Title (e.g. Spoken Languages / Achievements)"
                    value={info.title}
                    onChange={(e) => {
                      const next = [...(form.additionalInfo || [])];
                      next[idx] = { ...info, title: e.target.value };
                      setForm((p) => ({ ...p, additionalInfo: next }));
                    }}
                    className={`flex-1 ${inputClass}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((p) => ({
                        ...p,
                        additionalInfo: (p.additionalInfo || []).filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-zinc-400 hover:text-rose-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  placeholder="Details (e.g. English, Hindi, Marathi)"
                  value={info.detail}
                  onChange={(e) => {
                    const next = [...(form.additionalInfo || [])];
                    next[idx] = { ...info, detail: e.target.value };
                    setForm((p) => ({ ...p, additionalInfo: next }));
                  }}
                  className={`w-full ${inputClass}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Live Paper Preview (Classic Serif 1-Col OR Modern Two-Column Pro) */}
        <div className="lg:col-span-7">
          {form.template === 'modern' ? (
            <div className="resume-print-sheet bg-white text-zinc-900 rounded-2xl px-8 py-8 shadow-2xl ring-1 ring-zinc-300/90 dark:ring-zinc-800 min-h-[760px] font-sans">
              {/* Top Header with Initials Monogram */}
              <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-zinc-200">
                <div className="min-w-0">
                  <h2 className="text-2xl sm:text-[26px] font-black tracking-tight uppercase text-zinc-900 leading-none">
                    {form.personal.fullName || 'YOUR NAME'}
                  </h2>
                  <p className="text-sm font-bold text-sky-600 mt-1">
                    {form.personal.headline || 'Target Role'}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] text-zinc-600">
                    {form.personal.phone && (
                      <span className="inline-flex items-center space-x-1">
                        <Phone className="w-3 h-3 text-sky-600" />
                        <span>{form.personal.phone}</span>
                      </span>
                    )}
                    {form.personal.email && (
                      <span className="inline-flex items-center space-x-1">
                        <Mail className="w-3 h-3 text-sky-600" />
                        <span>{form.personal.email}</span>
                      </span>
                    )}
                    {form.personal.linkedin && (
                      <span className="inline-flex items-center space-x-1">
                        <Linkedin className="w-3 h-3 text-sky-600" />
                        <span>LinkedIn</span>
                      </span>
                    )}
                    {form.personal.github && (
                      <span className="inline-flex items-center space-x-1">
                        <Github className="w-3 h-3 text-sky-600" />
                        <span>GitHub</span>
                      </span>
                    )}
                    {form.personal.location && (
                      <span className="inline-flex items-center space-x-1">
                        <MapPin className="w-3 h-3 text-sky-600" />
                        <span>{form.personal.location}</span>
                      </span>
                    )}
                  </div>
                </div>

                {form.personal.showAvatar !== false && (
                  form.personal.photo ? (
                    <img
                      src={form.personal.photo}
                      alt={form.personal.fullName || 'Candidate'}
                      className="w-16 h-16 rounded-full object-cover ring-2 ring-sky-500/30 flex-shrink-0 shadow-sm"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-sky-500 text-white flex items-center justify-center text-lg font-extrabold tracking-wide flex-shrink-0 shadow-sm">
                      {(form.personal.fullName || 'YN')
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .slice(0, 2)}
                    </div>
                  )
                )}
              </div>

              {/* Modern Two-Column Body */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                {/* Left Column: Summary, Experience, Projects, Education */}
                <div className="sm:col-span-7 space-y-5">
                  {form.summary && (
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-2">
                        Summary
                      </h3>
                      <p className="text-[11px] text-zinc-700 leading-relaxed">
                        {form.summary}
                      </p>
                    </section>
                  )}

                  {form.experience.length > 0 && (
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-2">
                        Experience
                      </h3>
                      <div className="space-y-3">
                        {form.experience.map((exp, idx) => (
                          <div key={idx}>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-xs font-bold text-zinc-900">{exp.role || 'Role'}</span>
                              <span className="text-[10px] font-medium text-zinc-500">{exp.period}</span>
                            </div>
                            {exp.company && (
                              <div className="text-[11px] font-semibold text-sky-600">{exp.company}</div>
                            )}
                            <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-zinc-700 leading-relaxed">
                              {parseBullets(exp.bullets).map((b, bIdx) => (
                                <li key={bIdx}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {form.projects.length > 0 && (
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-2">
                        Projects
                      </h3>
                      <div className="space-y-3">
                        {form.projects.map((pr, idx) => (
                          <div key={idx}>
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-xs font-bold text-zinc-900">{pr.name || 'Project Title'}</span>
                              {pr.date && (
                                <span className="text-[10px] font-medium text-zinc-500">{pr.date}</span>
                              )}
                            </div>
                            {pr.tech && (
                              <div className="text-[10px] font-semibold text-sky-600 mt-0.5">{pr.tech}</div>
                            )}
                            <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-zinc-700 leading-relaxed">
                              {parseBullets(pr.description).map((b, bIdx) => (
                                <li key={bIdx}>{b}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {form.education.length > 0 && (
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-2">
                        Education
                      </h3>
                      <div className="space-y-2.5">
                        {form.education.map((ed, idx) => (
                          <div key={idx}>
                            <div className="text-xs font-bold text-zinc-900">{ed.degree}</div>
                            <div className="text-[11px] font-semibold text-sky-600">{ed.institution}</div>
                            <div className="text-[10px] text-zinc-500 mt-0.5">
                              {[ed.year, ed.location].filter(Boolean).join(' • ')}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {(form.additionalInfo || []).length > 0 && (
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-2">
                        Additional Information
                      </h3>
                      <div className="space-y-2">
                        {(form.additionalInfo || []).map((info, idx) => (
                          <div key={idx}>
                            <div className="text-[11px] font-bold text-zinc-900">{info.title}</div>
                            <div className="text-[10px] text-zinc-600 leading-relaxed">{info.detail}</div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* Right Column: Skill Tags, Certifications & Languages */}
                <div className="sm:col-span-5 space-y-5">
                  {form.skillGroups.some((g) => g.category || g.items) && (
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-2.5">
                        Skills
                      </h3>
                      <div className="space-y-3">
                        {form.skillGroups
                          .filter((g) => g.category || g.items)
                          .map((sg, idx) => {
                            const tags = String(sg.items || '')
                              .split(',')
                              .map((t) => t.trim())
                              .filter(Boolean);
                            return (
                              <div key={idx} className="pb-2 border-b border-dashed border-zinc-200 last:border-0">
                                <div className="text-[11px] font-bold text-sky-600 mb-1.5">
                                  {sg.category || 'Skills'}
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="px-2 py-0.5 rounded bg-zinc-50 border border-zinc-300 text-[10px] font-medium text-zinc-800"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </section>
                  )}

                  {form.certifications.length > 0 && (
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-2.5">
                        Certifications
                      </h3>
                      <div className="space-y-2.5">
                        {form.certifications.map((cert, idx) => (
                          <div key={idx}>
                            <div className="text-[11px] font-bold text-zinc-900">{cert.title}</div>
                            {cert.date && (
                              <div className="text-[10px] font-semibold text-sky-600">{cert.date}</div>
                            )}
                            <p className="text-[10px] text-zinc-600 mt-0.5 leading-relaxed">
                              {parseBullets(cert.description).join(' ')}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {(form.languages || []).length > 0 && (
                    <section>
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 border-b-2 border-zinc-900 pb-1 mb-2.5">
                        Languages
                      </h3>
                      <div className="space-y-2.5">
                        {(form.languages || []).map((lang, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-2 pb-1.5 border-b border-dashed border-zinc-200 last:border-0"
                          >
                            <div>
                              <div className="text-[11px] font-bold text-zinc-900">{lang.name}</div>
                              <div className="text-[10px] text-zinc-500">{lang.level}</div>
                            </div>
                            <div className="flex items-center space-x-1">
                              {[1, 2, 3, 4, 5].map((dot) => (
                                <span
                                  key={dot}
                                  className={`w-2.5 h-2.5 rounded-full ${
                                    dot <= (lang.score || 3) ? 'bg-sky-500' : 'bg-zinc-200'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div
              style={serifPaperStyle}
              className="resume-print-sheet bg-white text-black rounded-2xl px-8 py-8 shadow-2xl ring-1 ring-zinc-300/90 dark:ring-zinc-800 min-h-[760px]"
            >
            {/* Header Block */}
            {form.template === 'classic' ? (
              <div className="text-center mb-4">
                <h2
                  style={{ fontVariant: 'small-caps' }}
                  className="text-[28px] font-normal tracking-wide text-black leading-tight"
                >
                  {form.personal.fullName || 'Your Name'}
                </h2>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 text-[11px] text-black">
                  {form.personal.phone && (
                    <span className="inline-flex items-center space-x-1">
                      <Phone className="w-3 h-3 fill-black text-black" />
                      <span>{form.personal.phone}</span>
                    </span>
                  )}
                  {form.personal.email && (
                    <a
                      href={`mailto:${form.personal.email}`}
                      className="inline-flex items-center space-x-1 underline underline-offset-2 text-black"
                    >
                      <Mail className="w-3 h-3 text-black" />
                      <span>{form.personal.email}</span>
                    </a>
                  )}
                  {form.personal.linkedin && (
                    <a
                      href={normalizeUrl(form.personal.linkedin)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1 underline underline-offset-2 text-black"
                    >
                      <Linkedin className="w-3 h-3 text-black" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {form.personal.github && (
                    <a
                      href={normalizeUrl(form.personal.github)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1 underline underline-offset-2 text-black"
                    >
                      <Github className="w-3 h-3 text-black" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {form.personal.location && (
                    <span className="inline-flex items-center space-x-1">
                      <MapPin className="w-3 h-3 fill-black text-white stroke-black" />
                      <span>{form.personal.location}</span>
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="border-l-4 border-indigo-600 pl-4 mb-5">
                <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900">
                  {form.personal.fullName || 'Your Name'}
                </h2>
                <p className="text-sm font-semibold text-indigo-600 mt-0.5">
                  {form.personal.headline || 'Target Role'}
                </p>
                <p className="text-[11px] text-zinc-600 mt-1.5">
                  {[
                    form.personal.phone,
                    form.personal.email,
                    form.personal.linkedin,
                    form.personal.github,
                    form.personal.location,
                  ]
                    .filter(Boolean)
                    .join('  •  ')}
                </p>
              </div>
            )}

            {/* Summary Section */}
            {form.summary && (
              <section className="mb-3.5">
                <h3
                  className={
                    form.template === 'classic'
                      ? 'text-[13.5px] font-bold text-black border-b border-black pb-[1px] mb-1.5'
                      : 'text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2'
                  }
                >
                  Summary
                </h3>
                <p className="text-[11px] text-black leading-[1.42] text-justify">
                  {form.summary}
                </p>
              </section>
            )}

            {/* Skills Section */}
            {form.skillGroups.some((g) => g.category || g.items) && (
              <section className="mb-3.5">
                <h3
                  className={
                    form.template === 'classic'
                      ? 'text-[13.5px] font-bold text-black border-b border-black pb-[1px] mb-1.5'
                      : 'text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2'
                  }
                >
                  Skills
                </h3>
                <div className="space-y-0.5">
                  {form.skillGroups
                    .filter((g) => g.category || g.items)
                    .map((sg, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-[168px_1fr] items-baseline text-[11px] leading-[1.4] text-black"
                      >
                        <span className="font-bold pr-2">
                          • {sg.category ? `${sg.category}:` : 'Skills:'}
                        </span>
                        <span>{sg.items}</span>
                      </div>
                    ))}
                </div>
              </section>
            )}

            {/* Experience Section (rendered when present) */}
            {form.experience.length > 0 && (
              <section className="mb-3.5">
                <h3
                  className={
                    form.template === 'classic'
                      ? 'text-[13.5px] font-bold text-black border-b border-black pb-[1px] mb-1.5'
                      : 'text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2'
                  }
                >
                  Experience
                </h3>
                <div className="space-y-2.5">
                  {form.experience.map((exp, idx) => {
                    const bullets = parseBullets(exp.bullets);
                    return (
                      <div key={idx}>
                        <div className="flex items-baseline justify-between text-[11.5px] text-black">
                          <span className="font-bold">
                            {exp.role || 'Role'}
                            {exp.company ? ` — ${exp.company}` : ''}
                          </span>
                          <span className="font-bold text-[11px]">{exp.period}</span>
                        </div>
                        {bullets.length > 0 && (
                          <ul className="list-disc pl-6 mt-0.5 space-y-0.5 text-[11px] leading-[1.38] text-black">
                            {bullets.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Projects Section */}
            {form.projects.length > 0 && (
              <section className="mb-3.5">
                <h3
                  className={
                    form.template === 'classic'
                      ? 'text-[13.5px] font-bold text-black border-b border-black pb-[1px] mb-1.5'
                      : 'text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2'
                  }
                >
                  Projects
                </h3>
                <div className="space-y-2.5">
                  {form.projects.map((pr, idx) => {
                    const bullets = parseBullets(pr.description);
                    return (
                      <div key={idx}>
                        <div className="flex items-baseline justify-between gap-2 text-black">
                          <span className="text-[11.5px] font-bold">
                            {pr.name || 'Project Title'}
                          </span>
                          {pr.date && (
                            <span className="text-[11px] font-bold flex-shrink-0">
                              {pr.date}
                            </span>
                          )}
                        </div>
                        {pr.tech && (
                          <div className="text-[11px] italic text-black leading-snug">
                            {pr.tech}
                          </div>
                        )}
                        {bullets.length > 0 && (
                          <ul className="list-disc pl-6 mt-0.5 space-y-0.5 text-[11px] leading-[1.38] text-black">
                            {bullets.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Education Section */}
            {form.education.length > 0 && (
              <section className="mb-3.5">
                <h3
                  className={
                    form.template === 'classic'
                      ? 'text-[13.5px] font-bold text-black border-b border-black pb-[1px] mb-1.5'
                      : 'text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2'
                  }
                >
                  Education
                </h3>
                <div className="space-y-2">
                  {form.education.map((ed, idx) => (
                    <div key={idx}>
                      <div className="flex items-baseline justify-between gap-2 text-black">
                        <span className="text-[11.5px] font-bold">
                          {ed.institution || 'Institution'}
                        </span>
                        {ed.year && (
                          <span className="text-[11px] font-bold flex-shrink-0">
                            {ed.year}
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline justify-between gap-2 text-[11px] italic text-black">
                        <span>{ed.degree}</span>
                        {ed.location && (
                          <span className="flex-shrink-0">{ed.location}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications Section */}
            {form.certifications.length > 0 && (
              <section>
                <h3
                  className={
                    form.template === 'classic'
                      ? 'text-[13.5px] font-bold text-black border-b border-black pb-[1px] mb-1.5'
                      : 'text-xs font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-200 pb-1 mb-2'
                  }
                >
                  Certifications
                </h3>
                <div className="space-y-2">
                  {form.certifications.map((cert, idx) => {
                    const bullets = parseBullets(cert.description);
                    return (
                      <div key={idx}>
                        <div className="flex items-baseline justify-between gap-2 text-black">
                          <span className="text-[11.5px] font-bold">
                            {cert.title || 'Certification'}
                          </span>
                          {cert.date && (
                            <span className="text-[11px] font-bold flex-shrink-0">
                              {cert.date}
                            </span>
                          )}
                        </div>
                        {bullets.length > 0 && (
                          <ul className="list-disc pl-6 mt-0.5 space-y-0.5 text-[11px] leading-[1.38] text-black">
                            {bullets.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Languages & Additional Info in Classic Serif */}
            {((form.languages || []).length > 0 || (form.additionalInfo || []).length > 0) && (
              <section className="mt-3.5">
                <h3 className="text-[13.5px] font-bold text-black border-b border-black pb-[1px] mb-1.5">
                  Additional Information
                </h3>
                <div className="space-y-0.5 text-[11px] leading-[1.4] text-black">
                  {(form.languages || []).length > 0 && (
                    <div className="grid grid-cols-[168px_1fr] items-baseline">
                      <span className="font-bold pr-2">• Languages:</span>
                      <span>
                        {(form.languages || [])
                          .filter((l) => l.name)
                          .map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`)
                          .join(', ')}
                      </span>
                    </div>
                  )}
                  {(form.additionalInfo || [])
                    .filter((i) => i.title || i.detail)
                    .map((info, idx) => (
                      <div key={idx} className="grid grid-cols-[168px_1fr] items-baseline">
                        <span className="font-bold pr-2">• {info.title || 'Details'}:</span>
                        <span>{info.detail}</span>
                      </div>
                    ))}
                </div>
              </section>
            )}
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
