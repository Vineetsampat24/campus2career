import mongoose from 'mongoose';

const ResumeDraftSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    template: { type: String, default: 'classic' },
    personal: {
      fullName: String,
      email: String,
      phone: String,
      location: String,
      linkedin: String,
      github: String,
      headline: String,
      photo: String,
      showAvatar: { type: Boolean, default: true },
    },
    summary: String,
    skills: [String],
    skillGroups: [
      {
        category: String,
        items: String,
      },
    ],
    experience: [
      {
        role: String,
        company: String,
        period: String,
        bullets: String,
      },
    ],
    education: [
      {
        degree: String,
        institution: String,
        year: String,
        location: String,
      },
    ],
    projects: [
      {
        name: String,
        tech: String,
        date: String,
        description: String,
      },
    ],
    certifications: [
      {
        title: String,
        date: String,
        description: String,
      },
    ],
    languages: [
      {
        name: String,
        level: String,
        score: Number,
      },
    ],
    additionalInfo: [
      {
        title: String,
        detail: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('ResumeDraft', ResumeDraftSchema);
