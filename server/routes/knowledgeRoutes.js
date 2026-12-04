import express from 'express';
import { getKnowledgeBase } from '../data/knowledgeBase.js';

const router = express.Router();

// GET /api/knowledge/roles - Search or list grounded O*NET + ESCO + SO 2025 tech roles
router.get('/roles', (req, res) => {
  const { roles } = getKnowledgeBase();
  const q = (req.query.q || '').trim().toLowerCase();
  const category = (req.query.category || '').trim();
  const limit = Math.min(200, Math.max(1, parseInt(req.query.limit || '100', 10)));

  let filtered = roles;

  if (category && category !== 'All') {
    filtered = filtered.filter((r) => r.category === category);
  }

  if (q) {
    filtered = filtered.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        (r.aliases || []).some((a) => a.toLowerCase().includes(q)) ||
        (r.essentialSkills || []).some((s) => s.toLowerCase().includes(q))
    );
  }

  const categories = ['All', ...Array.from(new Set(roles.map((r) => r.category).filter(Boolean)))];

  res.json({
    success: true,
    total: filtered.length,
    categories,
    roles: filtered.slice(0, limit),
  });
});

// GET /api/knowledge/roles/:slug - Detailed role benchmark
router.get('/roles/:slug', (req, res) => {
  const { roles, skillMap, learningMap } = getKnowledgeBase();
  const role = roles.find((r) => r.slug === req.params.slug);
  if (!role) {
    return res.status(404).json({ success: false, message: 'Role benchmark not found.' });
  }

  const essentialDetails = (role.essentialSkills || []).map((k) => skillMap.get(k) || { key: k, name: k });
  const optionalDetails = (role.optionalSkills || []).map((k) => skillMap.get(k) || { key: k, name: k });
  const roadmap = (role.essentialSkills || [])
    .map((k) => learningMap.get(k))
    .filter(Boolean);

  res.json({
    success: true,
    role,
    essentialDetails,
    optionalDetails,
    roadmap,
  });
});

// GET /api/knowledge/skills - Top industry skills from Stack Overflow 2025 + ESCO + O*NET
router.get('/skills', (req, res) => {
  const { skills } = getKnowledgeBase();
  const q = (req.query.q || '').trim().toLowerCase();
  const limit = Math.min(200, Math.max(1, parseInt(req.query.limit || '50', 10)));

  const filtered = q
    ? skills.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.key.includes(q) ||
          (s.aliases || []).some((a) => a.includes(q))
      )
    : skills;

  res.json({
    success: true,
    total: filtered.length,
    skills: filtered.slice(0, limit),
  });
});

export default router;
