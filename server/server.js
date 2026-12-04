import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB, isMongoConnected } from './config/db.js';
import { initKnowledgeBase } from './data/knowledgeBase.js';
import authRoutes from './routes/authRoutes.js';
import analysisRoutes from './routes/analysisRoutes.js';
import knowledgeRoutes from './routes/knowledgeRoutes.js';
import careerRoutes from './routes/careerRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin requests, configured origins, Render/Vercel preview/prod hosts, and local dev
      if (!origin) return callback(null, true);
      const clean = origin.replace(/\/+$/, '');
      if (
        allowedOrigins.includes('*') ||
        allowedOrigins.includes(clean) ||
        /^https:\/\/[a-z0-9-]+\.(onrender\.com|vercel\.app)$/i.test(clean) ||
        clean.startsWith('http://localhost:') ||
        clean.startsWith('http://127.0.0.1:')
      ) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'Campus2Career ATS API',
    database: isMongoConnected() ? 'mongodb' : 'local-fallback',
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/knowledge', knowledgeRoutes);
app.use('/api', analysisRoutes);
app.use('/api', careerRoutes);

// Multer & Global Error Handler
app.use((err, req, res, next) => {
  if (err && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'Uploaded file exceeds the 10MB size limit.',
    });
  }
  console.error('Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

// Unmatched API routes return clean JSON 404 before SPA fallback
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Serve static frontend in production (or whenever dist build is present)
const distPath = path.resolve(__dirname, '../dist');
if (process.env.NODE_ENV === 'production' || fs.existsSync(path.join(distPath, 'index.html'))) {
  app.use(express.static(distPath));
  app.use((req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

connectDB().then(async () => {
  await initKnowledgeBase();
  app.listen(PORT, () => {
    console.log(`✓ Express API running on http://localhost:${PORT}`);
  });
});
