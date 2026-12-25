import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import Analysis from '../models/Analysis.js';
import ResumeDraft from '../models/ResumeDraft.js';
import AssessmentResult from '../models/AssessmentResult.js';
import CareerRoadmap from '../models/CareerRoadmap.js';
import { isMongoConnected } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_DB_PATH = path.join(__dirname, 'db.json');

function readLocalDB() {
  try {
    if (!fs.existsSync(LOCAL_DB_PATH)) {
      const initial = { users: [], analyses: [], resumes: [], assessments: [], roadmaps: [] };
      fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initial, null, 2));
      return initial;
    }
    const parsed = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
    return {
      users: parsed.users || [],
      analyses: parsed.analyses || [],
      resumes: parsed.resumes || [],
      assessments: parsed.assessments || [],
      roadmaps: parsed.roadmaps || [],
    };
  } catch {
    return { users: [], analyses: [], resumes: [], assessments: [], roadmaps: [] };
  }
}

function writeLocalDB(data) {
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2));
}

function sanitizeUser(user) {
  if (!user) return null;
  const obj = typeof user.toObject === 'function' ? user.toObject() : { ...user };
  delete obj.password;
  obj.id = obj._id ? String(obj._id) : obj.id;
  return obj;
}

export const dbStore = {
  async findUserByEmail(email, includePassword = false) {
    const normalized = email.toLowerCase().trim();
    if (isMongoConnected()) {
      const query = User.findOne({ email: normalized });
      if (includePassword) query.select('+password');
      return query.exec();
    }
    const db = readLocalDB();
    const user = db.users.find((u) => u.email === normalized);
    if (!user) return null;
    return includePassword ? { ...user } : sanitizeUser(user);
  },

  async findUserById(id) {
    if (isMongoConnected()) {
      const user = await User.findById(id);
      return sanitizeUser(user);
    }
    const db = readLocalDB();
    const user = db.users.find((u) => u._id === id || u.id === id);
    return sanitizeUser(user);
  },

  async createUser({ name, email, password, targetRole }) {
    const normalized = email.toLowerCase().trim();
    if (isMongoConnected()) {
      const user = await User.create({
        name: name.trim(),
        email: normalized,
        password,
        targetRole: targetRole || 'Full Stack Developer',
      });
      return sanitizeUser(user);
    }

    const db = readLocalDB();
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newId = crypto.randomBytes(12).toString('hex');
    const now = new Date().toISOString();

    const newUser = {
      _id: newId,
      id: newId,
      name: name.trim(),
      email: normalized,
      password: hashedPassword,
      targetRole: targetRole || 'Full Stack Developer',
      createdAt: now,
      updatedAt: now,
    };

    db.users.push(newUser);
    writeLocalDB(db);
    return sanitizeUser(newUser);
  },

  async verifyPassword(userDoc, candidatePassword) {
    if (isMongoConnected() && typeof userDoc.comparePassword === 'function') {
      return userDoc.comparePassword(candidatePassword);
    }
    return bcrypt.compare(candidatePassword, userDoc.password);
  },

  async createAnalysis(payload) {
    if (isMongoConnected()) {
      const doc = await Analysis.create(payload);
      return doc.toObject();
    }

    const db = readLocalDB();
    const newId = crypto.randomBytes(12).toString('hex');
    const now = new Date().toISOString();
    const record = {
      _id: newId,
      id: newId,
      ...payload,
      createdAt: now,
      updatedAt: now,
    };
    db.analyses.unshift(record);
    writeLocalDB(db);
    return record;
  },

  async getAnalysesByUser(userId) {
    if (isMongoConnected()) {
      return Analysis.find({ userId }).sort({ createdAt: -1 }).limit(50).lean();
    }
    const db = readLocalDB();
    return db.analyses
      .filter((a) => String(a.userId) === String(userId))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async getAnalysisById(id, userId) {
    if (isMongoConnected()) {
      return Analysis.findOne({ _id: id, userId }).lean();
    }
    const db = readLocalDB();
    return (
      db.analyses.find(
        (a) => (a._id === id || a.id === id) && String(a.userId) === String(userId)
      ) || null
    );
  },

  async deleteAnalysis(id, userId) {
    if (isMongoConnected()) {
      const deleted = await Analysis.findOneAndDelete({ _id: id, userId });
      return Boolean(deleted);
    }
    const db = readLocalDB();
    const before = db.analyses.length;
    db.analyses = db.analyses.filter(
      (a) => !((a._id === id || a.id === id) && String(a.userId) === String(userId))
    );
    if (db.analyses.length !== before) {
      writeLocalDB(db);
      return true;
    }
    return false;
  },

  // Resume Builder Drafts
  async createResumeDraft(payload) {
    if (isMongoConnected()) {
      const doc = await ResumeDraft.create(payload);
      return doc.toObject();
    }
    const db = readLocalDB();
    const newId = crypto.randomBytes(12).toString('hex');
    const now = new Date().toISOString();
    const record = { _id: newId, id: newId, ...payload, createdAt: now, updatedAt: now };
    db.resumes.unshift(record);
    writeLocalDB(db);
    return record;
  },

  async getResumesByUser(userId) {
    if (isMongoConnected()) {
      return ResumeDraft.find({ userId }).sort({ createdAt: -1 }).lean();
    }
    const db = readLocalDB();
    return db.resumes
      .filter((r) => String(r.userId) === String(userId))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async deleteResumeDraft(id, userId) {
    if (isMongoConnected()) {
      const deleted = await ResumeDraft.findOneAndDelete({ _id: id, userId });
      return Boolean(deleted);
    }
    const db = readLocalDB();
    const before = db.resumes.length;
    db.resumes = db.resumes.filter(
      (r) => !((r._id === id || r.id === id) && String(r.userId) === String(userId))
    );
    if (db.resumes.length !== before) {
      writeLocalDB(db);
      return true;
    }
    return false;
  },

  // Assessments & Soft Skills Results (keep only latest 6 attempts per user & type)
  async createAssessmentResult(payload) {
    const KEEP_LIMIT = 6;
    if (isMongoConnected()) {
      const doc = await AssessmentResult.create(payload);
      const stale = await AssessmentResult.find({ userId: payload.userId, type: payload.type })
        .sort({ createdAt: -1 })
        .skip(KEEP_LIMIT)
        .select('_id')
        .lean();
      if (stale.length > 0) {
        await AssessmentResult.deleteMany({ _id: { $in: stale.map((s) => s._id) } });
      }
      return doc.toObject();
    }
    const db = readLocalDB();
    const newId = crypto.randomBytes(12).toString('hex');
    const now = new Date().toISOString();
    const record = { _id: newId, id: newId, ...payload, createdAt: now };
    db.assessments.unshift(record);
    let keptForPair = 0;
    db.assessments = db.assessments.filter((a) => {
      if (String(a.userId) === String(payload.userId) && a.type === payload.type) {
        keptForPair += 1;
        return keptForPair <= KEEP_LIMIT;
      }
      return true;
    });
    writeLocalDB(db);
    return record;
  },

  async getAssessmentsByUser(userId) {
    if (isMongoConnected()) {
      return AssessmentResult.find({ userId }).sort({ createdAt: -1 }).limit(12).lean();
    }
    const db = readLocalDB();
    return db.assessments
      .filter((a) => String(a.userId) === String(userId))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 12);
  },

  // AI Career Roadmaps & Daily Progress
  async getRoadmapsByUser(userId) {
    if (isMongoConnected()) {
      return CareerRoadmap.find({ userId }).sort({ updatedAt: -1 }).lean();
    }
    const db = readLocalDB();
    return db.roadmaps
      .filter((r) => String(r.userId) === String(userId))
      .sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
  },

  async getRoadmapById(id, userId) {
    if (isMongoConnected()) {
      return CareerRoadmap.findOne({ _id: id, userId }).lean();
    }
    const db = readLocalDB();
    return (
      db.roadmaps.find(
        (r) => (r._id === id || r.id === id) && String(r.userId) === String(userId)
      ) || null
    );
  },

  async createRoadmap(payload) {
    if (isMongoConnected()) {
      const doc = await CareerRoadmap.create(payload);
      return doc.toObject();
    }
    const db = readLocalDB();
    const newId = crypto.randomBytes(12).toString('hex');
    const now = new Date().toISOString();
    const record = { _id: newId, id: newId, ...payload, createdAt: now, updatedAt: now };
    db.roadmaps.unshift(record);
    writeLocalDB(db);
    return record;
  },

  async updateRoadmap(id, userId, updater) {
    if (isMongoConnected()) {
      const doc = await CareerRoadmap.findOne({ _id: id, userId });
      if (!doc) return null;
      const updatedFields = typeof updater === 'function' ? updater(doc.toObject()) : updater;
      Object.assign(doc, updatedFields);
      await doc.save();
      return doc.toObject();
    }
    const db = readLocalDB();
    const idx = db.roadmaps.findIndex(
      (r) => (r._id === id || r.id === id) && String(r.userId) === String(userId)
    );
    if (idx === -1) return null;
    const current = db.roadmaps[idx];
    const updatedFields = typeof updater === 'function' ? updater(current) : updater;
    db.roadmaps[idx] = { ...current, ...updatedFields, updatedAt: new Date().toISOString() };
    writeLocalDB(db);
    return db.roadmaps[idx];
  },

  async deleteRoadmap(id, userId) {
    if (isMongoConnected()) {
      const deleted = await CareerRoadmap.findOneAndDelete({ _id: id, userId });
      return Boolean(deleted);
    }
    const db = readLocalDB();
    const before = db.roadmaps.length;
    db.roadmaps = db.roadmaps.filter(
      (r) => !((r._id === id || r.id === id) && String(r.userId) === String(userId))
    );
    if (db.roadmaps.length !== before) {
      writeLocalDB(db);
      return true;
    }
    return false;
  },
};
