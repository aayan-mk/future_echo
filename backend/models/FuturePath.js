const mongoose = require('mongoose');

const futurePathSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  career_title: { type: String, required: true },
  description: { type: String },
  required_skills: [String],
  education_path: { type: String },
  estimated_salary_2035: { type: Number },
  lifestyle_description: { type: String },
  risk_level: { type: String, enum: ['low', 'medium', 'high', 'very_high'] },
  growth_rate: { type: Number, min: 0, max: 100 },
  probability: { type: Number, min: 0, max: 100 },
  
  timeline: [{
    year: Number,
    career_stage: String,
    income: Number,
    skills_acquired: [String],
    life_events: [String],
    location: String
  }],
  
  category: { type: String, enum: ['tech', 'business', 'creative', 'academic', 'freelance', 'science', 'media', 'other'] }
}, { timestamps: true });

module.exports = mongoose.model('FuturePath', futurePathSchema);
