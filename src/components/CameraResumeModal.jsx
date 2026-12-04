import React, { useState, useRef, useEffect } from 'react';
import {
  Camera,
  X,
  Crop,
  Sparkles,
  RotateCw,
  Check,
  Upload,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import Tesseract from 'tesseract.js';

function autoDetectDocumentCrop(canvas) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  if (!ctx || w < 20 || h < 20) return { x: 6, y: 6, w: 88, h: 88 };

  const sampleW = 160;
  const sampleH = Math.max(80, Math.round((h / w) * 160));
  const off = document.createElement('canvas');
  off.width = sampleW;
  off.height = sampleH;
  const octx = off.getContext('2d');
  octx.drawImage(canvas, 0, 0, sampleW, sampleH);
  const { data } = octx.getImageData(0, 0, sampleW, sampleH);

  // Measure brightness across sample pixels to detect white paper page vs background
  let sum = 0;
  const luma = new Float32Array(sampleW * sampleH);
  for (let i = 0; i < sampleW * sampleH; i++) {
    const idx = i * 4;
    const v = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
    luma[i] = v;
    sum += v;
  }
  const avg = sum / (sampleW * sampleH);
  const threshold = Math.max(115, avg * 0.92);

  let minX = sampleW;
  let maxX = 0;
  let minY = sampleH;
  let maxY = 0;
  let hits = 0;

  for (let y = 0; y < sampleH; y++) {
    for (let x = 0; x < sampleW; x++) {
      if (luma[y * sampleW + x] >= threshold) {
        hits++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Only apply detected box if it captures a sensible document region (15%..95%)
  if (hits > sampleW * sampleH * 0.15 && maxX > minX + 20 && maxY > minY + 20) {
    const padX = 2;
    const padY = 2;
    const leftPct = Math.max(0, Math.round((minX / sampleW) * 100) - padX);
    const topPct = Math.max(0, Math.round((minY / sampleH) * 100) - padY);
    const rightPct = Math.min(100, Math.round((maxX / sampleW) * 100) + padX);
    const bottomPct = Math.min(100, Math.round((maxY / sampleH) * 100) + padY);
    const cw = rightPct - leftPct;
    const ch = bottomPct - topPct;
    if (cw >= 25 && ch >= 25 && (cw < 97 || ch < 97)) {
      return { x: leftPct, y: topPct, w: cw, h: ch };
    }
  }

  return { x: 6, y: 5, w: 88, h: 90 };
}

export default function CameraResumeModal({ isOpen, onClose, onExtractedText }) {
  const [step, setStep] = useState('camera'); // 'camera' | 'crop'
  const [cameraError, setCameraError] = useState('');
  const [capturedUrl, setCapturedUrl] = useState('');
  const [cropMode, setCropMode] = useState('auto'); // 'auto' | 'manual'
  const [cropBox, setCropBox] = useState({ x: 6, y: 5, w: 88, h: 90 });
  const [ocrProgress, setOcrProgress] = useState(0);
  const [extracting, setExtracting] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const imgContainerRef = useRef(null);
  const dragStateRef = useRef(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  };

  const startCamera = async () => {
    setCameraError('');
    stopCamera();
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Camera API not supported in this browser. Upload a resume photo below instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      setCameraError('Camera permission denied or unavailable. You can upload a resume photo directly below.');
    }
  };

  useEffect(() => {
    if (isOpen && step === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isOpen, step]);

  if (!isOpen) return null;

  const loadCanvasAndAutoCrop = (canvas) => {
    const detected = autoDetectDocumentCrop(canvas);
    setCapturedUrl(canvas.toDataURL('image/jpeg', 0.95));
    setCropBox(detected);
    setCropMode('auto');
    setStep('crop');
  };

  const handleCapturePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    loadCanvasAndAutoCrop(canvas);
  };

  const handlePhotoFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext('2d').drawImage(img, 0, 0);
      loadCanvasAndAutoCrop(canvas);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  };

  const handleRotate90 = () => {
    if (!capturedUrl) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.height;
      canvas.height = img.width;
      const ctx = canvas.getContext('2d');
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      const nextDetected = autoDetectDocumentCrop(canvas);
      setCapturedUrl(canvas.toDataURL('image/jpeg', 0.95));
      setCropBox(nextDetected);
    };
    img.src = capturedUrl;
  };

  const handleRunAutoCrop = () => {
    if (!capturedUrl) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext('2d').drawImage(img, 0, 0);
      setCropBox(autoDetectDocumentCrop(canvas));
      setCropMode('auto');
    };
    img.src = capturedUrl;
  };

  const handleMouseMoveBox = (e) => {
    const drag = dragStateRef.current;
    const rect = imgContainerRef.current?.getBoundingClientRect();
    if (!drag || !rect) return;
    const dx = ((e.clientX - drag.startX) / rect.width) * 100;
    const dy = ((e.clientY - drag.startY) / rect.height) * 100;
    const b = drag.orig;

    if (drag.type === 'move') {
      const nx = Math.max(0, Math.min(100 - b.w, b.x + dx));
      const ny = Math.max(0, Math.min(100 - b.h, b.y + dy));
      setCropBox({ ...b, x: Math.round(nx), y: Math.round(ny) });
    } else if (drag.type === 'se') {
      const nw = Math.max(20, Math.min(100 - b.x, b.w + dx));
      const nh = Math.max(20, Math.min(100 - b.y, b.h + dy));
      setCropBox({ ...b, w: Math.round(nw), h: Math.round(nh) });
    } else if (drag.type === 'nw') {
      const nx = Math.max(0, Math.min(b.x + b.w - 20, b.x + dx));
      const ny = Math.max(0, Math.min(b.y + b.h - 20, b.y + dy));
      setCropBox({
        x: Math.round(nx),
        y: Math.round(ny),
        w: Math.round(b.w + (b.x - nx)),
        h: Math.round(b.h + (b.y - ny)),
      });
    }
    setCropMode('manual');
  };

  const handleExtractOcr = async () => {
    if (!capturedUrl || extracting) return;
    setExtracting(true);
    setOcrProgress(5);

    try {
      const img = await new Promise((resolve, reject) => {
        const i = new Image();
        i.onload = () => resolve(i);
        i.onerror = reject;
        i.src = capturedUrl;
      });

      const sx = Math.round((cropBox.x / 100) * img.width);
      const sy = Math.round((cropBox.y / 100) * img.height);
      const sw = Math.max(40, Math.round((cropBox.w / 100) * img.width));
      const sh = Math.max(40, Math.round((cropBox.h / 100) * img.height));

      const cropped = document.createElement('canvas');
      cropped.width = sw;
      cropped.height = sh;
      const ctx = cropped.getContext('2d');
      ctx.filter = 'contrast(1.22) grayscale(1)';
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

      const { data } = await Tesseract.recognize(cropped, 'eng', {
        logger: (m) => {
          if (m.status === 'recognizing text' && typeof m.progress === 'number') {
            setOcrProgress(Math.max(10, Math.round(m.progress * 100)));
          }
        },
      });

      const text = (data?.text || '').trim();
      onExtractedText(text || 'Could not detect clear text — please adjust crop closer to resume text or retry.');
      stopCamera();
      onClose();
    } catch {
      onExtractedText('OCR scan failed — please ensure the resume text is well-lit and in focus.');
      stopCamera();
      onClose();
    } finally {
      setExtracting(false);
      setOcrProgress(0);
    }
  };

  return (
    <div
      onMouseMove={handleMouseMoveBox}
      onMouseUp={() => {
        dragStateRef.current = null;
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
    >
      <div className="w-full max-w-2xl studio-card rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <Camera className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {step === 'camera' ? 'Scan Resume with Camera' : 'Crop & Extract Resume Text'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {step === 'camera' ? (
            <>
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-zinc-800 flex items-center justify-center">
                {!cameraError ? (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-6 border-2 border-dashed border-amber-400/70 rounded-xl pointer-events-none" />
                  </>
                ) : (
                  <div className="p-6 text-center space-y-3">
                    <Camera className="w-8 h-8 text-zinc-500 mx-auto" />
                    <p className="text-xs text-zinc-300 max-w-sm">{cameraError}</p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="cursor-pointer inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-xs font-semibold text-slate-800 dark:text-zinc-200 transition-colors">
                  <Upload className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Upload Resume Photo</span>
                  <input type="file" accept="image/*" onChange={handlePhotoFile} className="hidden" />
                </label>

                {!cameraError && (
                  <button
                    type="button"
                    onClick={handleCapturePhoto}
                    className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/25"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Capture &amp; Auto-Crop</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Crop Mode Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-zinc-900 p-1 rounded-xl border border-slate-200 dark:border-zinc-800 text-xs">
                  <button
                    type="button"
                    onClick={handleRunAutoCrop}
                    className={`inline-flex items-center space-x-1 px-3 py-1 rounded-lg font-semibold transition-all ${
                      cropMode === 'auto'
                        ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-zinc-400'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Auto Crop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCropMode('manual')}
                    className={`inline-flex items-center space-x-1 px-3 py-1 rounded-lg font-semibold transition-all ${
                      cropMode === 'manual'
                        ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-zinc-400'
                    }`}
                  >
                    <Crop className="w-3.5 h-3.5" />
                    <span>Manual Crop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCropBox({ x: 0, y: 0, w: 100, h: 100 });
                      setCropMode('manual');
                    }}
                    className="px-2.5 py-1 rounded-lg text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    Full Frame
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={handleRotate90}
                    className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-300"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Rotate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep('camera')}
                    className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs font-medium text-slate-700 dark:text-zinc-300"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retake</span>
                  </button>
                </div>
              </div>

              {/* Interactive Crop Stage */}
              <div
                ref={imgContainerRef}
                className="relative max-h-[340px] mx-auto overflow-hidden rounded-xl bg-slate-950 border border-slate-200 dark:border-zinc-800 select-none flex items-center justify-center"
              >
                <img
                  src={capturedUrl}
                  alt="Captured resume"
                  draggable={false}
                  className="max-h-[340px] w-auto object-contain opacity-90"
                />
                {/* Interactive Crop Box */}
                <div
                  onMouseDown={(e) => {
                    dragStateRef.current = {
                      type: 'move',
                      startX: e.clientX,
                      startY: e.clientY,
                      orig: cropBox,
                    };
                  }}
                  style={{
                    left: `${cropBox.x}%`,
                    top: `${cropBox.y}%`,
                    width: `${cropBox.w}%`,
                    height: `${cropBox.h}%`,
                  }}
                  className="absolute border-2 border-amber-400 bg-indigo-500/10 cursor-move shadow-[0_0_0_9999px_rgba(0,0,0,0.48)]"
                >
                  {/* Top-Left Handle */}
                  <div
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      dragStateRef.current = {
                        type: 'nw',
                        startX: e.clientX,
                        startY: e.clientY,
                        orig: cropBox,
                      };
                    }}
                    className="w-4 h-4 rounded-full bg-amber-400 border-2 border-white absolute -top-2 -left-2 cursor-nwse-resize"
                  />
                  {/* Bottom-Right Handle */}
                  <div
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      dragStateRef.current = {
                        type: 'se',
                        startX: e.clientX,
                        startY: e.clientY,
                        orig: cropBox,
                      };
                    }}
                    className="w-4 h-4 rounded-full bg-amber-400 border-2 border-white absolute -bottom-2 -right-2 cursor-nwse-resize"
                  />
                </div>
              </div>

              {/* Fine Sliders for Touch / Precision Manual Crop */}
              {cropMode === 'manual' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] text-slate-600 dark:text-zinc-400">
                  <label className="space-y-1">
                    <span>Left ({cropBox.x}%)</span>
                    <input
                      type="range"
                      min={0}
                      max={75}
                      value={cropBox.x}
                      onChange={(e) => {
                        const nx = Number(e.target.value);
                        setCropBox((b) => ({ ...b, x: nx, w: Math.min(b.w, 100 - nx) }));
                      }}
                      className="w-full accent-indigo-600"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>Top ({cropBox.y}%)</span>
                    <input
                      type="range"
                      min={0}
                      max={75}
                      value={cropBox.y}
                      onChange={(e) => {
                        const ny = Number(e.target.value);
                        setCropBox((b) => ({ ...b, y: ny, h: Math.min(b.h, 100 - ny) }));
                      }}
                      className="w-full accent-indigo-600"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>Width ({cropBox.w}%)</span>
                    <input
                      type="range"
                      min={20}
                      max={100 - cropBox.x}
                      value={cropBox.w}
                      onChange={(e) => setCropBox((b) => ({ ...b, w: Number(e.target.value) }))}
                      className="w-full accent-indigo-600"
                    />
                  </label>
                  <label className="space-y-1">
                    <span>Height ({cropBox.h}%)</span>
                    <input
                      type="range"
                      min={20}
                      max={100 - cropBox.y}
                      value={cropBox.h}
                      onChange={(e) => setCropBox((b) => ({ ...b, h: Number(e.target.value) }))}
                      className="w-full accent-indigo-600"
                    />
                  </label>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-1">
                <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                  Drag box corners to tighten around your resume, then extract text.
                </p>
                <button
                  type="button"
                  onClick={handleExtractOcr}
                  disabled={extracting}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md disabled:opacity-60"
                >
                  {extracting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Extracting {ocrProgress}%</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Use Cropped Resume</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
