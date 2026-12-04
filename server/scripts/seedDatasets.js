import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';
import RoleBenchmark from '../models/RoleBenchmark.js';
import SkillCatalog from '../models/SkillCatalog.js';
import LearningResource from '../models/LearningResource.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROCESSED_DIR = path.resolve(__dirname, '../../datasets/processed');

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/promptforge_ats';
  console.log(`Connecting to MongoDB: ${uri.replace(/\/\/([^:]+):([^@]+)@/, '//$1:***@')}`);

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  } catch (err) {
    console.error(`✗ Could not connect to MongoDB: ${err.message}`);
    console.error('  Check MONGODB_URI in your .env file and ensure MongoDB/Atlas Network Access is active.');
    process.exit(1);
  }

  const skills = JSON.parse(fs.readFileSync(path.join(PROCESSED_DIR, 'skills.json'), 'utf-8'));
  const roles = JSON.parse(fs.readFileSync(path.join(PROCESSED_DIR, 'roles.json'), 'utf-8'));
  const learning = JSON.parse(fs.readFileSync(path.join(PROCESSED_DIR, 'learning_resources.json'), 'utf-8'));

  if (skills.length > 0) {
    await SkillCatalog.bulkWrite(
      skills.map((s) => ({
        updateOne: { filter: { key: s.key }, update: { $set: s }, upsert: true },
      }))
    );
  }

  if (roles.length > 0) {
    await RoleBenchmark.bulkWrite(
      roles.map((r) => ({
        updateOne: { filter: { slug: r.slug }, update: { $set: r }, upsert: true },
      }))
    );
  }

  if (learning.length > 0) {
    await LearningResource.bulkWrite(
      learning.map((l) => ({
        updateOne: { filter: { skillKey: l.skillKey }, update: { $set: l }, upsert: true },
      }))
    );
  }

  console.log(`✓ Seeded MongoDB successfully:`);
  console.log(`  - RoleBenchmark: ${roles.length} roles`);
  console.log(`  - SkillCatalog: ${skills.length} skills`);
  console.log(`  - LearningResource: ${learning.length} learning paths`);

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
