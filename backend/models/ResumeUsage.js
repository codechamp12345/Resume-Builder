import mongoose from 'mongoose';

const resumeUsageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  templateUsed: {
    type: String,
    enum: ['Simple', 'Professional', 'CV'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('ResumeUsage', resumeUsageSchema);
