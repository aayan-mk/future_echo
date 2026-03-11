const mongoose = require('mongoose');

const simulationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  path: { type: mongoose.Schema.Types.ObjectId, ref: 'FuturePath' },
  
  decisions: [{
    decision: String,
    weight: Number,
    impact_area: String,
    applied_at: { type: Date, default: Date.now }
  }],
  
  results: [{
    year: Number,
    career_stage: String,
    income: Number,
    skills: [String],
    life_events: [String],
    location: String,
    happiness_index: Number,
    career_growth: Number
  }],
  
  reality_check: {
    no_action_income: Number,
    no_action_skills: [String],
    no_action_career: String,
    warning_message: String
  },
  
  skills_gap: [{
    skill: String,
    current_level: Number,
    required_level: Number,
    gap: Number,
    priority: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Simulation', simulationSchema);
