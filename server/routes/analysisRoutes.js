import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/authMiddleware.js';
import { dbStore } from '../data/store.js';
import { extractTextFromFile, runAtsAnalysis } from '../utils/atsAnalyzer.js';
import { isMongoConnected } from '../config/db.js';

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// POST /api/analyze - Parse resume, compute ATS score, persist to database
router.post('/analyze', protect, upload.single('resume'), async (req, res) => {
  try {
    const { roleTitle = '', jobDescription = '', experienceLevel = 'Mid-Level' } = req.body;
    let resumeText = (req.body.resumeText || '').trim();
    let fileName = 'Pasted Resume';

    if (req.file) {
      fileName = req.file.originalname || 'Uploaded Resume';
      const extracted = await extractTextFromFile(req.file);
      if (!extracted || extracted.replace(/\s+/g, '').length < 15) {
        return res.status(400).json({
          success: false,
          message:
            'Could not extract selectable text from that file (it may be a scanned/image PDF). Please use the Camera OCR button or paste your resume text.',
        });
      }
      // Always prefer freshly extracted text when a file is uploaded
      resumeText = extracted;
    }

    if (!resumeText) {
      return res.status(400).json({
        success: false,
        message: 'Could not extract readable text from the resume. Please paste your resume text or upload a text-based PDF/DOCX.',
      });
    }

    if (!roleTitle.trim() && !jobDescription.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a target role title (or paste a job description).',
      });
    }

    const analysis = runAtsAnalysis(resumeText, jobDescription, roleTitle, experienceLevel);
    const userId = req.user._id || req.user.id;

    const saved = await dbStore.createAnalysis({
      userId,
      fileName,
      roleTitle: roleTitle.trim() || 'Target Role',
      experienceLevel,
      jobDescription,
      resumePreview: resumeText.slice(0, 600),
      ...analysis,
    });

    res.status(201).json({
      success: true,
      ...saved,
      extractedText: req.file ? resumeText : undefined,
      scannedPreview: resumeText.slice(0, 1500),
      source: 'backend',
      storage: isMongoConnected() ? 'mongodb' : 'local-fallback',
    });
  } catch (error) {
    console.error('Analyze error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to analyze resume.',
    });
  }
});

// GET /api/analyses - List scan history for authenticated user
router.get('/analyses', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const analyses = await dbStore.getAnalysesByUser(userId);
    res.json({
      success: true,
      analyses,
      storage: isMongoConnected() ? 'mongodb' : 'local-fallback',
    });
  } catch (error) {
    console.error('Fetch analyses error:', error);
    res.status(500).json({ success: false, message: 'Failed to load scan history.' });
  }
});

// GET /api/analyses/:id - Get a single saved analysis
router.get('/analyses/:id', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const item = await dbStore.getAnalysisById(req.params.id, userId);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Analysis record not found.' });
    }
    res.json({ success: true, analysis: item });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load analysis.' });
  }
});

// DELETE /api/analyses/:id - Delete a saved analysis
router.delete('/analyses/:id', protect, async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const deleted = await dbStore.deleteAnalysis(req.params.id, userId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Analysis record not found.' });
    }
    res.json({ success: true, message: 'Scan deleted from history.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete analysis.' });
  }
});

export default router;
