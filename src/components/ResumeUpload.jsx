import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  Trash2,
  Edit3,
  Camera,
} from 'lucide-react';
import CameraResumeModal from './CameraResumeModal';

export default function ResumeUpload({
  resumeText,
  setResumeText,
  resumeFile,
  setResumeFile,
}) {
  const [mode, setMode] = useState(
    resumeFile ? 'upload' : resumeText && resumeText.trim() ? 'paste' : 'upload'
  );
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const fileInputRef = useRef(null);

  const wordCount = resumeText
    ? resumeText.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const handleFileProcess = (file) => {
    setFileError(null);
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setFileError('File exceeds 10MB limit. Please upload a smaller document.');
      return;
    }

    const validExtensions = ['.pdf', '.docx', '.doc', '.txt'];
    const hasValidExt = validExtensions.some((ext) =>
      file.name.toLowerCase().endsWith(ext)
    );

    if (!hasValidExt) {
      setFileError('Please upload a .pdf, .docx, .doc, or .txt file.');
      return;
    }

    setResumeFile(file);
    setMode('upload');

    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setResumeText(e.target.result || '');
      };
      reader.readAsText(file);
    } else {
      // Clear any previous resume text so the backend extracts freshly from the new file
      setResumeText('');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="studio-card rounded-2xl p-5 sm:p-6 flex flex-col h-full transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
            📄 Candidate Resume
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Upload PDF/DOCX or paste resume text
          </p>
        </div>

        <div className="flex items-center bg-slate-900/[0.04] dark:bg-white/[0.04] p-1 rounded-xl border border-slate-900/[0.07] dark:border-white/[0.08] text-xs">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all flex items-center space-x-1.5 ${
              mode === 'upload'
                ? 'bg-white dark:bg-white/[0.12] text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5" />
            <span>File</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('paste')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all flex items-center space-x-1.5 ${
              mode === 'paste'
                ? 'bg-white dark:bg-white/[0.12] text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Paste</span>
          </button>
          <button
            type="button"
            onClick={() => setCameraOpen(true)}
            className="px-2.5 py-1 rounded-lg font-medium transition-all flex items-center space-x-1.5 text-sky-700 dark:text-cyan-300 hover:bg-white/80 dark:hover:bg-white/[0.1]"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Camera</span>
          </button>
        </div>
      </div>

      {/* Input Body */}
      {mode === 'upload' ? (
        <div className="flex-1 flex flex-col">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx,.doc,.txt"
            onChange={(e) => handleFileProcess(e.target.files?.[0])}
            className="hidden"
          />

          {!resumeFile ? (
            <div
              onDrop={handleDrop}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onClick={() => fileInputRef.current?.click()}
              className={`flex-1 min-h-[210px] border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-indigo-500 bg-indigo-500/5 scale-[0.99]'
                  : 'border-zinc-200 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-950/40 hover:bg-indigo-50/30 dark:hover:bg-zinc-900/40'
              }`}
            >
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-zinc-900 border border-indigo-100 dark:border-zinc-800 flex items-center justify-center mb-4 text-indigo-600 dark:text-indigo-400">
                <UploadCloud className="w-7 h-7" />
              </div>
              <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                Drop your resume here, or{' '}
                <span className="text-indigo-600 dark:text-indigo-400 underline underline-offset-4">
                  browse files
                </span>
              </p>
              <p className="text-xs text-zinc-500 mt-1.5">
                Supports PDF, DOCX, DOC, TXT • Max 10 MB
              </p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between bg-zinc-50 dark:bg-zinc-950/60 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {resumeFile.name}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {(resumeFile.size / 1024).toFixed(1)} KB • Ready for parsing
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 flex-shrink-0">
                  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Attached</span>
                  </span>
                  <button
                    onClick={handleRemoveFile}
                    type="button"
                    className="p-1.5 text-zinc-400 hover:text-rose-500 rounded-lg transition-colors"
                    title="Remove File"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-1.5">
                  <span>Optional pasted text override</span>
                  <span>{wordCount} words</span>
                </div>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Text is extracted automatically from your PDF/DOCX on scan. Or paste extra details here..."
                  className="w-full flex-1 min-h-[150px] bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs text-zinc-800 dark:text-zinc-300 placeholder-zinc-400 dark:placeholder-zinc-500 font-mono focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            </div>
          )}

          {fileError && (
            <div className="mt-3 flex items-center space-x-2 text-xs text-rose-600 dark:text-rose-400 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{fileError}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col">
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your full resume content here (Summary, Skills, Experience, Education)..."
            className="w-full flex-1 min-h-[210px] bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-xs text-zinc-900 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors font-mono resize-none leading-relaxed"
          />

          <div className="flex items-center justify-between text-[11px] text-zinc-500 mt-2 px-1">
            <span>{wordCount} words</span>
            {resumeText && (
              <button
                type="button"
                onClick={() => setResumeText('')}
                className="hover:text-rose-500 transition-colors"
              >
                Clear text
              </button>
            )}
          </div>
        </div>
      )}

      <CameraResumeModal
        isOpen={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onExtractedText={(text) => {
          setResumeFile(null);
          setResumeText(text);
          setMode('paste');
        }}
      />
    </div>
  );
}
