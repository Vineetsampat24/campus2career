import mongoose from 'mongoose';

const SkillCatalogSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, index: true },
    aliases: [String],
    demandWeight: { type: Number, default: 0 },
    soMentions: { type: Number, default: 0 },
    isHotTech: { type: Boolean, default: false },
    sources: [String],
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model('SkillCatalog', SkillCatalogSchema);
