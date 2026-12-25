import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './components/AuthPage';
import LandingPage from './components/LandingPage';
import ThemeToggle from './components/ThemeToggle';
import ServicesView from './components/ServicesView';
import { AboutView, ContactView } from './components/AboutContactView';
import Footer from './components/Footer';
import ScrollProgressBar from './components/ScrollProgressBar';
import CursorSpotlight from './components/CursorSpotlight';
import ChatbotWidget from './components/ChatbotWidget';
import ResumeUpload from './components/ResumeUpload';
import JobDescriptionInput from './components/JobDescriptionInput';
import AtsScoreCard, { AtsAuditSidebar } from './components/AtsScoreCard';
import SkillsComparison from './components/SkillsComparison';
import FormatGrammarPanel from './components/FormatGrammarPanel';
import RecommendationsView from './components/RecommendationsView';
import DsaPracticeView from './components/DsaPracticeView';
import RoleInsightsPanel from './components/RoleInsightsPanel';
import ResumeBuilderView from './components/ResumeBuilderView';
import CoursesView from './components/CoursesView';
import AssessmentView from './components/AssessmentView';
import SoftSkillsView from './components/SoftSkillsView';
import JobRecommendationsView from './components/JobRecommendationsView';
import RoadmapView from './components/RoadmapView';
import AnalyzingOverlay from './components/AnalyzingOverlay';
import ExportReportModal from './components/ExportReportModal';
import { analyzeResume } from './services/api';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Loader2,
  Cpu,
  FileSearch,
  LogOut,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'roadmap', label: 'AI Roadmap' },
  { id: 'checker', label: 'Resume Checker' },
  { id: 'contact', label: 'Contact' },
];

const VIEW_LABELS = {
  about: 'About',
  services: 'Services',
  roadmap: 'AI Career Roadmap',
  checker: 'Resume Checker (ATS)',
  builder: 'Resume Builder',
  courses: 'Courses & Domains',
  assessment: 'Online Assessment',
  softskills: 'Soft Skills',
  jobs: 'Job Recommendations',
  dsa: 'DSA Practice Sheet',
  contact: 'Contact',
};

function WorkspaceApp() {
  const { user, loading, logout } = useAuth();

  // Views: 'about' | 'services' | 'checker' | 'builder' | 'courses' | 'assessment' | 'softskills' | 'jobs' | 'dsa' | 'roadmap' | 'contact'
  const [activeView, setActiveView] = useState('about');
  const [authMode, setAuthMode] = useState(null); // null (landing) | 'login' | 'signup'
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [canGoBack, setCanGoBack] = useState(false);

  const [resumeText, setResumeText] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [roleTitle, setRoleTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [auditTab, setAuditTab] = useState('overview'); // 'overview' | 'format' | 'fixes' | 'roadmap' | 'benchmarks'
  const [builderAtsContext, setBuilderAtsContext] = useState(null);

  const [showExportModal, setShowExportModal] = useState(false);
  const [toast, setToast] = useState(null);

  const navStackDepth = useRef(0);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    if (!user) {
      setAnalysisResult(null);
    } else {
      setAuthMode(null);
    }
  }, [user]);

  // Browser Back/Forward SPA history without page reload
  useEffect(() => {
    if (!user) return;

    window.history.replaceState(
      { view: 'about', hasReport: false, reportId: null },
      '',
      '#about'
    );
    navStackDepth.current = 0;
    setCanGoBack(false);

    const handlePopState = (event) => {
      const state = event.state;
      if (!state) {
        setActiveView('about');
        setAnalysisResult(null);
        setCanGoBack(false);
        return;
      }

      setActiveView(state.view || 'about');
      if (state.hasReport && state.reportData) {
        setAnalysisResult(state.reportData);
      } else {
        setAnalysisResult(null);
      }

      navStackDepth.current = Math.max(0, navStackDepth.current - 1);
      setCanGoBack(
        navStackDepth.current > 0 || (state.view && state.view !== 'about') || Boolean(state.hasReport)
      );
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [user]);

  const navigateSPA = useCallback((nextView, nextReport = null) => {
    setActiveView(nextView);
    setAnalysisResult(nextReport);
    setMobileNavOpen(false);

    const hash = nextReport ? '#report' : `#${nextView}`;
    navStackDepth.current += 1;
    setCanGoBack(true);

    window.history.pushState(
      {
        view: nextView,
        hasReport: Boolean(nextReport),
        reportId: nextReport ? nextReport._id || nextReport.id || null : null,
        reportData: nextReport || null,
      },
      '',
      hash
    );

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackNavigation = useCallback(() => {
    if (navStackDepth.current > 0) {
      window.history.back();
    } else if (analysisResult) {
      setAnalysisResult(null);
      setCanGoBack(activeView !== 'about');
    } else if (activeView !== 'about') {
      setActiveView('about');
      setCanGoBack(false);
    }
  }, [analysisResult, activeView]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f7f6f2] dark:bg-[#05070d] flex items-center justify-center">
        <div className="flex items-center space-x-3 px-5 py-3 rounded-2xl studio-card text-slate-600 dark:text-slate-300 text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-sky-500 dark:text-cyan-400" />
          <span className="font-medium tracking-tight">Loading workspace...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    if (authMode) {
      return <AuthPage initialMode={authMode} onBack={() => setAuthMode(null)} />;
    }
    return <LandingPage onOpenAuth={(mode) => setAuthMode(mode || 'login')} />;
  }

  const handleReset = () => {
    setResumeText('');
    setResumeFile(null);
    setRoleTitle('');
    setJobDescription('');
    setAnalysisResult(null);
    showToast('Inputs cleared');
  };

  const handleAnalyze = async () => {
    if (!resumeText.trim() && !resumeFile) {
      showToast('Please upload a resume file or paste resume text.');
      return;
    }
    if (!roleTitle.trim() && !jobDescription.trim()) {
      showToast('Please enter a target role title (or paste a job description).');
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeResume({
        resumeText,
        resumeFile,
        roleTitle,
        jobDescription,
      });

      if (result.extractedText) {
        setResumeText(result.extractedText);
      }

      navigateSPA('checker', result);
      setAuditTab('overview');
      showToast('Scan complete ✨');
    } catch (err) {
      showToast(err.message || 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleInjectSkill = (skill) => {
    navigator.clipboard.writeText(skill);
    showToast(`Copied "${skill}" to clipboard`);
  };

  const handleSendBuilderToAts = (plainText, targetHeadline) => {
    setResumeText(plainText);
    setResumeFile(null);
    if (targetHeadline) setRoleTitle(targetHeadline);
    navigateSPA('checker', null);
    showToast('Resume loaded into ATS Checker ✨');
  };

  const handleOpenBuilderFromAts = (focusArea = 'all') => {
    if (!analysisResult) {
      navigateSPA('builder', null);
      return;
    }
    setBuilderAtsContext({
      focusArea,
      roleTitle: analysisResult.roleTitle || roleTitle || 'Software Developer',
      overallScore: analysisResult.overallScore ?? 0,
      missingSkills: analysisResult.skills?.missing || [],
      matchedSkills: analysisResult.skills?.matched || [],
      extractedProfile: analysisResult.extractedProfile || {},
      recommendations: analysisResult.recommendations || [],
      grammarIssues: analysisResult.grammarAudit?.issues || [],
      bulletRewrites: analysisResult.bulletAudit?.rewriteSuggestions || [],
    });
    navigateSPA('builder', null);
    showToast('ATS AI fixes loaded into Resume Builder ✨');
  };

  const handleSelectRoleForAts = (roleOrTitle) => {
    const title = typeof roleOrTitle === 'string' ? roleOrTitle : roleOrTitle.title;
    setRoleTitle(title);
    navigateSPA('checker', null);
    showToast(`Selected "${title}" 🎯`);
  };

  const initials = (user?.name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const showBackArrow = canGoBack || Boolean(analysisResult) || activeView !== 'about';

  return (
    <div className="relative min-h-screen bg-[#f7f6f2] dark:bg-[#05070d] text-[#0f172a] dark:text-zinc-100 flex flex-col transition-colors duration-300 overflow-x-clip">
      <ScrollProgressBar />
      <CursorSpotlight />
      {/* Subtle Ambient Background Motion (Low-intensity for calm internal workspace) */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-sky-400/12 dark:bg-cyan-500/[0.08] blur-[140px] animate-aurora" />
        <div className="absolute top-[22%] -right-40 w-[480px] h-[480px] rounded-full bg-indigo-400/10 dark:bg-blue-600/[0.09] blur-[150px] animate-aurora-delayed" />
        <div className="absolute -bottom-44 left-1/3 w-[520px] h-[520px] rounded-full bg-blue-300/10 dark:bg-violet-600/[0.07] blur-[160px] animate-aurora" />
        <div className="absolute inset-0 bg-dot-grid opacity-[0.35] dark:opacity-[0.28]" />
      </div>

      {/* Top Navbar with Back Arrow, Animated Campus2Career Brand + Theme Toggle */}
      <header className="sticky top-0 z-30 h-16 glass-nav">
        <div className="absolute bottom-0 left-0 right-0 h-px hairline-gradient pointer-events-none" />
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Back Arrow + Moving Campus2Career Brand */}
          <div className="flex items-center space-x-2.5 min-w-0">
            {showBackArrow && (
              <button
                type="button"
                onClick={handleBackNavigation}
                title="Go back"
                aria-label="Go back"
                className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/80 dark:bg-white/[0.05] hover:bg-white dark:hover:bg-white/[0.1] text-slate-700 dark:text-zinc-200 border border-slate-200/80 dark:border-white/10 shadow-sm transition-all flex-shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => navigateSPA('about', null)}
              className="flex items-center space-x-2.5 text-left group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 via-blue-600 to-violet-600 flex items-center justify-center shadow-md shadow-blue-500/25 flex-shrink-0 ring-1 ring-white/25 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300">
                <FileSearch className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="text-[15px] font-extrabold tracking-tight brand-text-moving block leading-tight">
                  Campus2Career
                </span>
                <span className="text-[9.5px] font-semibold text-slate-500 dark:text-slate-400 tracking-[0.2em] uppercase">
                  Career Intelligence
                </span>
              </div>
            </button>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/[0.04] dark:bg-white/[0.04] backdrop-blur-md p-1 rounded-2xl border border-slate-900/[0.07] dark:border-white/[0.08]">
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeView === item.id ||
                (item.id === 'services' &&
                  ['builder', 'courses', 'assessment', 'softskills', 'jobs', 'dsa'].includes(activeView));

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateSPA(item.id, null)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-white dark:bg-white/[0.11] text-sky-700 dark:text-white shadow-[0_2px_10px_-4px_rgba(15,23,42,0.2)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] ring-1 ring-slate-900/[0.06] dark:ring-white/10'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + User + Sign Out */}
          <div className="flex items-center space-x-2.5">
            <ThemeToggle />

            <div className="hidden sm:flex items-center space-x-2 pl-2.5 border-l border-slate-900/10 dark:border-white/10">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-sky-500 via-blue-600 to-violet-600 flex items-center justify-center text-[11px] font-bold text-white ring-1 ring-white/25 shadow-sm">
                {initials}
              </div>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 max-w-[110px] truncate">
                {user?.name}
              </span>
            </div>

            <button
              type="button"
              onClick={logout}
              title="Sign out"
              className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/10"
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileNavOpen && (
          <div className="md:hidden border-b border-slate-900/10 dark:border-white/10 bg-[#f8f7f4]/95 dark:bg-[#090d16]/95 backdrop-blur-xl px-4 py-3 space-y-1 shadow-xl">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateSPA(item.id, null)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeView === item.id
                    ? 'bg-sky-500/10 dark:bg-white/[0.1] text-sky-700 dark:text-white border border-sky-500/20 dark:border-white/10'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7">
        {/* Subtle Breadcrumb when inside a service */}
        {activeView !== 'about' && (
          <div className="mb-5 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => navigateSPA('about', null)}
                className="hover:text-indigo-500 transition-colors"
              >
                About
              </button>
              <span>/</span>
              <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                {analysisResult
                  ? `ATS Report — ${analysisResult.roleTitle || roleTitle}`
                  : VIEW_LABELS[activeView] || activeView}
              </span>
            </div>

            {activeView === 'checker' && !analysisResult && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center space-x-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>
        )}

        {/* Active View Switcher */}
        {activeView === 'about' && (
          <AboutView userName={user?.name} onNavigate={(v) => navigateSPA(v, null)} />
        )}

        {activeView === 'services' && (
          <ServicesView onOpenService={(id) => navigateSPA(id, null)} />
        )}

        {activeView === 'builder' && (
          <ResumeBuilderView
            user={user}
            onSendToAts={handleSendBuilderToAts}
            atsContext={builderAtsContext}
            onClearAtsContext={() => setBuilderAtsContext(null)}
          />
        )}

        {activeView === 'courses' && (
          <CoursesView onTakeAssessment={() => navigateSPA('assessment', null)} />
        )}

        {activeView === 'assessment' && <AssessmentView />}

        {activeView === 'softskills' && <SoftSkillsView />}

        {activeView === 'roadmap' && <RoadmapView />}

        {activeView === 'jobs' && (
          <JobRecommendationsView
            onRunAtsForRole={handleSelectRoleForAts}
            onOpenChecker={() => navigateSPA('checker', null)}
          />
        )}

        {activeView === 'dsa' && <DsaPracticeView />}

        {activeView === 'contact' && <ContactView user={user} />}

        {activeView === 'checker' && (
          analysisResult ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start animate-fade-in">
              <div className="lg:col-span-4">
                <AtsAuditSidebar
                  result={analysisResult}
                  onExport={() => setShowExportModal(true)}
                  onReAnalyze={handleAnalyze}
                  onNewUpload={() => setAnalysisResult(null)}
                  onOpenBuilder={() => handleOpenBuilderFromAts('all')}
                />
              </div>

              <div className="lg:col-span-8 space-y-4">
                <AtsScoreCard
                  result={analysisResult}
                  onOpenBuilder={handleOpenBuilderFromAts}
                />

                {/* 5 Organized Resume Audit Section Tabs */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-900/[0.04] dark:bg-white/[0.04] backdrop-blur-md border border-slate-900/[0.07] dark:border-white/[0.08] text-xs">
                  {[
                    { id: 'overview', label: 'Skills & Keywords' },
                    {
                      id: 'format',
                      label: 'Format, Bullets & Grammar',
                      count: analysisResult.grammarAudit?.totalIssues || 0,
                    },
                    {
                      id: 'fixes',
                      label: 'AI Fixes → Builder',
                      count: analysisResult.recommendations?.length || 0,
                    },
                    { id: 'roadmap', label: 'AI Roadmap' },
                    { id: 'benchmarks', label: 'Job Recommendations' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setAuditTab(t.id)}
                      className={`flex-1 min-w-[120px] py-2 px-2.5 rounded-xl font-semibold transition-all duration-200 inline-flex items-center justify-center space-x-1.5 ${
                        auditTab === t.id
                          ? 'bg-white dark:bg-white/[0.11] text-sky-700 dark:text-white shadow-sm ring-1 ring-slate-900/[0.06] dark:ring-white/10'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <span className="truncate">{t.label}</span>
                      {typeof t.count === 'number' && t.count > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300">
                          {t.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {auditTab === 'overview' && (
                  <div className="space-y-4 animate-fade-in">
                    <SkillsComparison
                      skills={analysisResult.skills}
                      keywordBreakdown={analysisResult.keywordBreakdown}
                      onInjectSkill={handleInjectSkill}
                      onOpenBuilder={handleOpenBuilderFromAts}
                    />
                  </div>
                )}

                {auditTab === 'format' && (
                  <div className="animate-fade-in">
                    <FormatGrammarPanel
                      result={analysisResult}
                      onOpenBuilder={handleOpenBuilderFromAts}
                    />
                  </div>
                )}

                {auditTab === 'fixes' && (
                  <div className="space-y-4 animate-fade-in">
                    <RecommendationsView
                      recommendations={analysisResult.recommendations}
                      extractedProfile={analysisResult.extractedProfile}
                      missingSkills={analysisResult.skills?.missing || []}
                      onOpenBuilder={handleOpenBuilderFromAts}
                    />
                  </div>
                )}

                {auditTab === 'roadmap' && (
                  <div className="animate-fade-in">
                    <RoleInsightsPanel
                      section="roadmap"
                      roleInsights={analysisResult.roleInsights}
                      matchedSkills={analysisResult.skills?.matched || []}
                      onOpenFullRoadmap={() => navigateSPA('roadmap', null)}
                    />
                  </div>
                )}

                {auditTab === 'benchmarks' && (
                  <div className="space-y-4 animate-fade-in">
                    <RoleInsightsPanel
                      section="benchmarks"
                      roleInsights={analysisResult.roleInsights}
                      matchedSkills={analysisResult.skills?.matched || []}
                      matchedRoles={analysisResult.matchedRoles || []}
                      onSelectRole={(selectedTitle) => {
                        setRoleTitle(selectedTitle);
                        setAnalysisResult(null);
                        showToast(`Target role set to "${selectedTitle}" 🎯 Click Run ATS Scan!`);
                      }}
                      onExploreAllRoles={() => navigateSPA('jobs', null)}
                    />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                    ✨ Resume Checker &amp; ATS Studio
                  </h1>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 mt-0.5">
                    Upload, paste, or scan via camera — run a targeted 5-pillar ATS, format &amp; grammar audit.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl btn-primary-glow text-white text-xs font-semibold disabled:opacity-50"
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Run ATS Scan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
                <ResumeUpload
                  resumeText={resumeText}
                  setResumeText={setResumeText}
                  resumeFile={resumeFile}
                  setResumeFile={setResumeFile}
                />
                <JobDescriptionInput
                  roleTitle={roleTitle}
                  setRoleTitle={setRoleTitle}
                  jobDescription={jobDescription}
                  setJobDescription={setJobDescription}
                />
              </div>
            </div>
          )
        )}
      </main>

      {/* Project Footer */}
      <Footer onNavigate={(v) => navigateSPA(v, null)} />

      {/* Floating AI Career Chatbot */}
      <ChatbotWidget userName={user?.name} />

      <AnalyzingOverlay isOpen={isAnalyzing} />

      <ExportReportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        result={analysisResult}
        roleTitle={analysisResult?.roleTitle || roleTitle}
      />

      {toast && (
        <div className="fixed bottom-5 left-5 z-50 flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl studio-card text-xs font-medium text-slate-800 dark:text-slate-100 shadow-2xl animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 flex-shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WorkspaceApp />
      </AuthProvider>
    </ThemeProvider>
  );
}
