import mongoose from 'mongoose';

const LearningResourceSchema = new mongoose.Schema(
  {
    skillKey: { type: String, required: true, unique: true, index: true },
    skillName: { type: String, required: true },
    priority: String,
    estimatedHours: Number,
    docsUrl: String,
    topics: [String],
    projectIdea: String,
  },
  { timestamps: true }
);

export default mongoose.model('LearningResource', LearningResourceSchema);
