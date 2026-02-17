import User from '../models/User.js';
import ResumeCounter from '../models/ResumeCounter.js';

// Get live statistics
export const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    
    let counter = await ResumeCounter.findOne();
    const totalResumesCreated = counter ? counter.totalResumesCreated : 0;

    res.status(200).json({
      totalUsers,
      totalResumesCreated
    });
  } catch (error) {
    console.error('Get Stats Error:', error);
    res.status(500).json({ message: 'Failed to get statistics' });
  }
};
