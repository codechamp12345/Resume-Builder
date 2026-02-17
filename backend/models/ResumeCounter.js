import mongoose from 'mongoose';

const resumeCounterSchema = new mongoose.Schema({
  totalResumesCreated: {
    type: Number,
    default: 0
  }
});

export default mongoose.model('ResumeCounter', resumeCounterSchema);
