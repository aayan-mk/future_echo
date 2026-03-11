const User = require('../models/User');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found.' });
    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile.' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const allowedFields = [
      'name', 'age', 'education_level', 'country', 'career_interest',
      'favorite_subjects', 'technical_skills', 'creative_skills',
      'risk_tolerance', 'income_expectation', 'dream_location',
      'work_life_balance', 'interests', 'personality_traits',
      'learning_preference', 'financial_background', 'career_goals',
      'onboarding_complete'
    ];
    
    const updates = {};
    allowedFields.forEach(field => {
      // Ignore undefined and empty strings to prevent Mongoose validation errors on enums/numbers
      if (req.body[field] !== undefined && req.body[field] !== '') {
        updates[field] = req.body[field];
      }
    });
    
    const user = await User.findByIdAndUpdate(req.userId, updates, { new: true, runValidators: true }).select('-password');
    
    if (!user) return res.status(404).json({ error: 'User not found.' });
    
    // Recompute profile vector
    user.computeProfileVector();
    await user.save();
    
    res.json({ message: 'Profile updated', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile. ' + error.message });
  }
};
