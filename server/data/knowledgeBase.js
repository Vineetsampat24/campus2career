import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { isMongoConnected } from '../config/db.js';
import RoleBenchmark from '../models/RoleBenchmark.js';
import SkillCatalog from '../models/SkillCatalog.js';
import LearningResource from '../models/LearningResource.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROCESSED_DIR = path.resolve(__dirname, '../../datasets/processed');

let cache = {
  loaded: false,
  roles: [],
  skills: [],
  learningResources: [],
  skillMap: new Map(),
  learningMap: new Map(),
};

function readProcessedJson(filename) {
  const filePath = path.join(PROCESSED_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function rebuildMaps(roles, skills, learningResources) {
  const skillMap = new Map();
  for (const s of skills) {
    skillMap.set(s.key, s);
  }
  const learningMap = new Map();
  for (const l of learningResources) {
    learningMap.set(l.skillKey, l);
  }
  cache = {
    loaded: true,
    roles,
    skills,
    learningResources,
    skillMap,
    learningMap,
  };
}

/**
 * Initialize the grounded dataset knowledge base.
 * Uses MongoDB collections when connected (auto-seeding if empty),
 * and falls back directly to datasets/processed/*.json otherwise.
 */
export async function initKnowledgeBase() {
  const localSkills = readProcessedJson('skills.json');
  const localRoles = readProcessedJson('roles.json');
  const localLearning = readProcessedJson('learning_resources.json');

  if (isMongoConnected()) {
    try {
      const [roleCount, skillCount] = await Promise.all([
        RoleBenchmark.countDocuments(),
        SkillCatalog.countDocuments(),
      ]);

      if (roleCount < localRoles.length && localRoles.length > 0) {
        await RoleBenchmark.bulkWrite(
          localRoles.map((r) => ({
            updateOne: { filter: { slug: r.slug }, update: { $set: r }, upsert: true },
          }))
        );
      }
      if (skillCount === 0 && localSkills.length > 0) {
        await SkillCatalog.bulkWrite(
          localSkills.map((s) => ({
            updateOne: { filter: { key: s.key }, update: { $set: s }, upsert: true },
          }))
        );
      }
      const learnCount = await LearningResource.countDocuments();
      if (learnCount === 0 && localLearning.length > 0) {
        await LearningResource.bulkWrite(
          localLearning.map((l) => ({
            updateOne: { filter: { skillKey: l.skillKey }, update: { $set: l }, upsert: true },
          }))
        );
      }

      const [dbRoles, dbSkills, dbLearning] = await Promise.all([
        RoleBenchmark.find().lean(),
        SkillCatalog.find().sort({ demandWeight: -1 }).lean(),
        LearningResource.find().lean(),
      ]);

      rebuildMaps(dbRoles, dbSkills, dbLearning);
      console.log(`✓ Knowledge Base loaded from MongoDB (${dbRoles.length} roles, ${dbSkills.length} skills)`);
      return cache;
    } catch (err) {
      console.warn('⚠ Falling back to processed JSON knowledge base:', err.message);
    }
  }

  rebuildMaps(localRoles, localSkills, localLearning);
  console.log(`✓ Knowledge Base loaded from datasets/processed (${localRoles.length} roles, ${localSkills.length} skills)`);
  return cache;
}

export function getKnowledgeBase() {
  if (!cache.loaded) {
    rebuildMaps(
      readProcessedJson('roles.json'),
      readProcessedJson('skills.json'),
      readProcessedJson('learning_resources.json')
    );
  }
  return cache;
}

export function findBestRoleMatch(roleTitle = '') {
  const { roles } = getKnowledgeBase();
  const q = roleTitle.trim().toLowerCase();
  if (!q || roles.length === 0) return null;

  // 1. Exact title or alias match
  const exact = roles.find(
    (r) =>
      r.title.toLowerCase() === q ||
      (r.aliases || []).some((a) => a.toLowerCase() === q)
  );
  if (exact) return exact;

  // 2. Token overlap scoring
  const tokens = q.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
  let best = null;
  let bestScore = 0;

  for (const r of roles) {
    const haystack = [r.title, ...(r.aliases || [])].join(' ').toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (haystack.includes(tok)) score += tok.length;
    }
    if (r.title.toLowerCase().includes(q) || q.includes(r.title.toLowerCase())) {
      score += 12;
    }
    if (score > bestScore) {
      bestScore = score;
      best = r;
    }
  }

  return bestScore >= 4 ? best : null;
}
