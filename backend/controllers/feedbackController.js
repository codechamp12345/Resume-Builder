import Feedback from '../models/Feedback.js';

// Submit feedback
export const submitFeedback = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    await Feedback.create({
      userId: req.userId || null,
      name,
      email,
      message
    });

    res.status(201).json({ message: 'Feedback submitted successfully' });
  } catch (error) {
    console.error('Feedback Error:', error);
    res.status(500).json({ message: 'Failed to submit feedback' });
  }
};
