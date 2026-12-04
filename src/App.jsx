import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './components/AuthPage';
import LandingPage from './components/LandingPage';
import ThemeToggle from './components/ThemeToggle';
import ServicesView from './components/ServicesView';
import { AboutView, ContactView } from './components/AboutContactView';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';
import ResumeUpload from './components/ResumeUpload';
import JobDescriptionInput from './components/JobDescriptionInput';
import AtsScoreCard, { AtsAuditSidebar } from './components/AtsScoreCard';
import SkillsComparison from './components/SkillsComparison';
import FormatGrammarPanel from './components/FormatGrammarPanel';
import RecommendationsView from './components/RecommendationsView';
import RoleExplorerView from './components/RoleExplorerView';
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
import { analyzeResume, matchJobsFromResume } from './services/api';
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
  Briefcase,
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
  roles: 'Role Benchmarks',
  dsa: 'DSA Practice Sheet',
  contact: 'Contact',
};

function WorkspaceApp() {
  const { user, loading, logout } = useAuth();

  // Views: 'about' | 'services' | 'checker' | 'builder' | 'courses' | 'assessment' | 'softskills' | 'jobs' | 'roles' | 'dsa' | 'roadmap' | 'contact'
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
  const [resumeMatchedJobs, setResumeMatchedJobs] = useState([]);
  const [matchingJobs, setMatchingJobs] = useState(false);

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
      <div className="min-h-screen bg-slate-50 dark:bg-[#09090b] flex items-center justify-center">
        <div className="flex items-center space-x-2.5 text-zinc-500 dark:text-zinc-400 text-sm">
          <Loader2 className="w-5 h-5 animate-spin text-indigo-500" />
          <span>Loading workspace...</span>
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
      const combinedText = result.extractedText || resumeText || [
        ...(result.skills?.matched || []),
        ...(result.skills?.extraInResume || []),
      ].join(' ');
      if (combinedText) {
        matchJobsFromResume({ resumeText: combinedText })
          .then((res) => setResumeMatchedJobs(res.jobs || []))
          .catch(() => {});
      }
      showToast('Scan complete ✨');
    } catch (err) {
      showToast(err.message || 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFindMatchingJobsFromResume = async () => {
    if (!resumeText.trim() && !resumeFile) {
      showToast('Upload, scan, or paste your resume first to get job recommendations.');
      return;
    }
    setMatchingJobs(true);
    try {
      let textToMatch = resumeText;
      if (!textToMatch.trim() && resumeFile) {
        const res = await analyzeResume({
          resumeText: '',
          resumeFile,
          roleTitle: roleTitle || 'Software Developer',
          jobDescription: '',
        });
        textToMatch = res.extractedText || [
          ...(res.skills?.matched || []),
          ...(res.skills?.extraInResume || []),
        ].join(' ');
        if (textToMatch) setResumeText(textToMatch);
      }
      const matchRes = await matchJobsFromResume({ resumeText: textToMatch });
      setResumeMatchedJobs(matchRes.jobs || []);
      showToast(`Found ${(matchRes.jobs || []).length} recommended job roles ✨`);
    } catch (err) {
      showToast(err.message || 'Could not load job recommendations right now.');
    } finally {
      setMatchingJobs(false);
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
    <div className="min-h-screen bg-[#f3f5fa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors duration-200">
      {/* Top Navbar with Back Arrow, Animated Campus2Career Brand + Theme Toggle */}
      <header className="sticky top-0 z-30 h-16 border-b border-slate-200/90 dark:border-zinc-800/80 bg-white/95 dark:bg-[#09090b]/85 backdrop-blur-md shadow-sm dark:shadow-none">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Back Arrow + Moving Campus2Career Brand */}
          <div className="flex items-center space-x-2.5 min-w-0">
            {showBackArrow && (
              <button
                type="button"
                onClick={handleBackNavigation}
                title="Go back"
                aria-label="Go back"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 transition-all flex-shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => navigateSPA('about', null)}
              className="flex items-center space-x-2.5 text-left group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-amber-500 flex items-center justify-center shadow-md shadow-indigo-600/25 flex-shrink-0 animate-glow-pulse group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300">
                <FileSearch className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="text-[15px] font-extrabold tracking-tight brand-text-moving block leading-tight">
                  Campus2Career
                </span>
                <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 tracking-widest uppercase">
                  CAREER STUDIO
                </span>
              </div>
            </button>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-100 dark:bg-zinc-900/70 p-1 rounded-xl border border-slate-200/90 dark:border-zinc-800">
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeView === item.id ||
                (item.id === 'services' &&
                  ['builder', 'courses', 'assessment', 'softskills', 'jobs', 'roles', 'dsa'].includes(activeView));

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateSPA(item.id, null)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-white shadow-sm ring-1 ring-slate-200/80 dark:ring-0'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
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

            <div className="hidden sm:flex items-center space-x-2 pl-2 border-l border-zinc-200 dark:border-zinc-800">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-[11px] font-bold text-white">
                {initials}
              </div>
              <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200 max-w-[110px] truncate">
                {user?.name}
              </span>
            </div>

            <button
              type="button"
              onClick={logout}
              title="Sign out"
              className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-rose-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              aria-label="Toggle navigation"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileNavOpen && (
          <div className="md:hidden border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c10] px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateSPA(item.id, null)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold ${
                  activeView === item.id
                    ? 'bg-indigo-50 dark:bg-zinc-800 text-indigo-600 dark:text-white'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7">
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
          <JobRecommendationsView onRunAtsForRole={handleSelectRoleForAts} />
        )}

        {activeView === 'roles' && (
          <RoleExplorerView onSelectRoleForAnalysis={handleSelectRoleForAts} />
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
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs">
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
                    { id: 'benchmarks', label: 'Job Roles & Benchmarks' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setAuditTab(t.id)}
                      className={`flex-1 min-w-[120px] py-2 px-2.5 rounded-lg font-semibold transition-all inline-flex items-center justify-center space-x-1.5 ${
                        auditTab === t.id
                          ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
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
                      matchedRoles={
                        analysisResult.matchedRoles?.length
                          ? analysisResult.matchedRoles
                          : resumeMatchedJobs
                      }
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
                    ✨ Resume Checker &amp; Job Fit Studio
                  </h1>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 mt-0.5">
                    Upload, paste, or scan via camera — run a targeted ATS audit or discover best-fit job roles.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleFindMatchingJobsFromResume}
                    disabled={matchingJobs}
                    className="inline-flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-200 text-xs font-semibold shadow-sm transition-all disabled:opacity-50"
                  >
                    {matchingJobs ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-500" />
                    ) : (
                      <Briefcase className="w-3.5 h-3.5 text-indigo-500" />
                    )}
                    <span>{matchingJobs ? 'Matching...' : 'Job Recommendations'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="inline-flex items-center justify-center space-x-2 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all disabled:opacity-50"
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

              {/* Clean Organized 2x2 Job Recommendations Card */}
              {resumeMatchedJobs.length > 0 && (
                <div className="studio-card rounded-2xl p-5 space-y-4 animate-fade-in">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                          Recommended Job Roles
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-zinc-400">
                          Click any role to set it as your ATS target
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        type="button"
                        onClick={() => navigateSPA('jobs', null)}
                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                      >
                        View All Roles →
                      </button>
                      <button
                        type="button"
                        onClick={() => setResumeMatchedJobs([])}
                        className="text-[11px] text-slate-400 hover:text-rose-500"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {resumeMatchedJobs.slice(0, 4).map((job) => (
                      <button
                        key={job.slug}
                        type="button"
                        onClick={() => {
                          setRoleTitle(job.title);
                          showToast(`Target role set to "${job.title}" 🎯`);
                        }}
                        className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-950/60 hover:border-indigo-400 border border-slate-200 dark:border-zinc-800 text-left flex flex-col justify-between gap-2 transition-all"
                      >
                        <div className="flex items-start justify-between gap-2 w-full">
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {job.title}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                              {job.category} • {job.matchedCount}/{job.totalEssential} skills
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-[10px] font-bold flex-shrink-0">
                            {job.matchPct}% fit
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-zinc-400 truncate w-full pt-1.5 border-t border-slate-200/70 dark:border-zinc-800/70 capitalize">
                          Matched: {(job.matchedSkills || []).slice(0, 3).join(', ') || job.category}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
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
        <div className="fixed bottom-5 left-5 z-50 flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#141418] border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-800 dark:text-zinc-200 shadow-2xl animate-fade-in">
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
