import mongoose from 'mongoose';

const RoleBenchmarkSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true, index: true },
    aliases: [String],
    category: { type: String, index: true },
    description: String,
    onetCode: String,
    escoUri: String,
    soDevType: String,
    soRespondentCount: { type: Number, default: 0 },
    riasec: {
      scores: { type: Map, of: Number },
      topInterests: [String],
    },
    essentialSkills: [String],
    optionalSkills: [String],
    topMarketStack: [
      {
        skill: String,
        key: String,
        adoptionPct: Number,
      },
    ],
    source: String,
  },
  { timestamps: true }
);

export default mongoose.model('RoleBenchmark', RoleBenchmarkSchema);
