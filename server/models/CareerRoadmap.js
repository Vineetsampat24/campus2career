import mongoose from 'mongoose';

const MilestoneSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    phaseIndex: { type: Number, required: true },
    title: { type: String, required: true },
    priority: { type: String, default: 'Essential' },
    estimatedHours: { type: Number, default: 10 },
    status: {
      type: String,
      enum: ['todo', 'in-progress', 'done'],
      default: 'todo',
    },
    topics: [String],
    projectIdea: String,
    docsUrl: String,
    isCustom: { type: Boolean, default: false },
    completedAt: Date,
  },
  { _id: false }
);

const DailyLogSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    summary: { type: String, required: true },
    hours: { type: Number, default: 1 },
    mood: { type: String, default: 'Focused' },
    milestoneTitle: String,
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const CareerRoadmapSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    roleSlug: String,
    roleTitle: { type: String, required: true },
    category: { type: String, default: 'Technology' },
    description: String,
    phases: [
      {
        index: Number,
        title: String,
        subtitle: String,
      },
    ],
    milestones: [MilestoneSchema],
    dailyLogs: [DailyLogSchema],
    streak: { type: Number, default: 0 },
    totalHours: { type: Number, default: 0 },
    lastCheckInDate: String,
  },
  { timestamps: true }
);

export default mongoose.model('CareerRoadmap', CareerRoadmapSchema);
