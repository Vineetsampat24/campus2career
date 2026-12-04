import mongoose from 'mongoose';

const AnalysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    fileName: {
      type: String,
      default: 'Pasted Resume',
    },
    roleTitle: {
      type: String,
      required: true,
      trim: true,
    },
    experienceLevel: {
      type: String,
      default: 'Mid-Level',
    },
    jobDescription: {
      type: String,
      default: '',
    },
    resumePreview: {
      type: String,
      default: '',
    },
    overallScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    verdict: {
      title: String,
      description: String,
      color: String,
      percentile: String,
    },
    metrics: {
      skillScore: Number,
      keywordScore: Number,
      formattingScore: Number,
      bulletScore: Number,
      grammarScore: Number,
      experienceScore: Number,
    },
    skills: {
      matched: [String],
      missing: [String],
      extraInResume: [String],
      totalRequired: Number,
    },
    keywordBreakdown: {
      matched: [String],
      missing: [String],
    },
    checks: [
      {
        id: String,
        title: String,
        status: String,
        message: String,
        impact: String,
      },
    ],
    formatAudit: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    bulletAudit: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    grammarAudit: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    matchedRoles: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    extractedProfile: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    recommendations: [
      {
        type: { type: String },
        category: String,
        builderAction: String,
        title: String,
        description: String,
      },
    ],
    roleInsights: {
      benchmarkRole: String,
      category: String,
      onetCode: String,
      soDevType: String,
      soRespondentCount: Number,
      riasec: {
        scores: { type: Map, of: Number },
        topInterests: [String],
      },
      topMarketStack: [
        {
          skill: String,
          key: String,
          adoptionPct: Number,
        },
      ],
      learningRoadmap: [
        {
          skillKey: String,
          skillName: String,
          priority: String,
          estimatedHours: Number,
          docsUrl: String,
          topics: [String],
          projectIdea: String,
        },
      ],
    },
    wordCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Analysis', AnalysisSchema);
