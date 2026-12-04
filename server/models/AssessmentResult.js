import mongoose from 'mongoose';

const AssessmentResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['technical', 'soft-skill'],
      default: 'technical',
    },
    domain: { type: String, required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    percentage: { type: Number, required: true },
    weakTopics: [String],
    feedback: String,
  },
  { timestamps: true }
);

export default mongoose.model('AssessmentResult', AssessmentResultSchema);
