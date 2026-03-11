const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  age: { type: Number, min: 13, max: 100 },
  education_level: { type: String, enum: ['high_school', 'bachelors', 'masters', 'phd', 'self_taught', 'other'] },
  country: { type: String },
  career_interest: { type: String },
  
  // Profile analysis fields
  favorite_subjects: [String],
  technical_skills: [String],
  creative_skills: [String],
  risk_tolerance: { type: Number, min: 1, max: 10, default: 5 },
  income_expectation: { type: String, enum: ['low', 'moderate', 'high', 'very_high'] },
  dream_location: { type: String },
  work_life_balance: { type: Number, min: 1, max: 10, default: 5 },
  interests: [String],
  personality_traits: [String],
  learning_preference: { type: String, enum: ['visual', 'hands_on', 'reading', 'mentorship', 'online'] },
  financial_background: { type: String, enum: ['limited', 'moderate', 'comfortable', 'affluent'] },
  career_goals: [String],
  
  // Profile vector (computed)
  profile_vector: {
    technical_score: { type: Number, default: 0 },
    creative_score: { type: Number, default: 0 },
    leadership_score: { type: Number, default: 0 },
    risk_score: { type: Number, default: 0 },
    ambition_score: { type: Number, default: 0 }
  },
  
  onboarding_complete: { type: Boolean, default: false }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Compute profile vector
userSchema.methods.computeProfileVector = function() {
  const techSkills = ['python', 'javascript', 'machine_learning', 'data_science', 'cloud', 'ai', 'programming', 'web_development', 'cybersecurity', 'blockchain'];
  const creativeSkills = ['design', 'writing', 'music', 'art', 'photography', 'video', 'content_creation', 'ux_design'];
  const leaderSkills = ['management', 'public_speaking', 'teamwork', 'strategy', 'negotiation', 'mentoring'];
  
  const allSkills = [...(this.technical_skills || []), ...(this.creative_skills || [])].map(s => s.toLowerCase());
  const allInterests = (this.interests || []).map(i => i.toLowerCase());
  
  this.profile_vector = {
    technical_score: Math.min(10, allSkills.filter(s => techSkills.some(t => s.includes(t))).length * 2 + (allInterests.filter(i => techSkills.some(t => i.includes(t))).length)),
    creative_score: Math.min(10, allSkills.filter(s => creativeSkills.some(c => s.includes(c))).length * 2 + (allInterests.filter(i => creativeSkills.some(c => i.includes(c))).length)),
    leadership_score: Math.min(10, allSkills.filter(s => leaderSkills.some(l => s.includes(l))).length * 2 + (this.personality_traits || []).filter(t => ['leader', 'ambitious', 'decisive', 'confident'].includes(t.toLowerCase())).length),
    risk_score: this.risk_tolerance || 5,
    ambition_score: this.income_expectation === 'very_high' ? 9 : this.income_expectation === 'high' ? 7 : this.income_expectation === 'moderate' ? 5 : 3
  };
  
  return this.profile_vector;
};

module.exports = mongoose.model('User', userSchema);
