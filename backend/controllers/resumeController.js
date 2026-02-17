import ResumeUsage from '../models/ResumeUsage.js';
import ResumeCounter from '../models/ResumeCounter.js';

// Track resume generation
export const trackResume = async (req, res) => {
  try {
    const { templateUsed } = req.body;

    if (!templateUsed || !['Simple', 'Professional', 'CV'].includes(templateUsed)) {
      return res.status(400).json({ message: 'Invalid template type' });
    }

    // Create usage record
    await ResumeUsage.create({
      userId: req.userId,
      templateUsed
    });

    // Increment counter
    let counter = await ResumeCounter.findOne();
    if (!counter) {
      counter = await ResumeCounter.create({ totalResumesCreated: 1 });
    } else {
      counter.totalResumesCreated += 1;
      await counter.save();
    }

    res.status(200).json({
      message: 'Resume tracked successfully',
      totalResumes: counter.totalResumesCreated
    });
  } catch (error) {
    console.error('Track Resume Error:', error);
    res.status(500).json({ message: 'Failed to track resume' });
  }
};
