import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import AvatarAI from '../components/AvatarAI';
import api from '../services/api';

const steps = [
  { title: 'About You', subtitle: 'Basic information to start your simulation', icon: '👤',
    fields: [
      { key: 'age', label: 'Age', type: 'number', placeholder: '25' },
      { key: 'country', label: 'Country', type: 'text', placeholder: 'India' },
      { key: 'education_level', label: 'Education Level', type: 'select', options: [
        { value: 'high_school', label: 'High School' },
        { value: 'bachelors', label: "Bachelor's Degree" },
        { value: 'masters', label: "Master's Degree" },
        { value: 'phd', label: 'PhD' },
        { value: 'self_taught', label: 'Self-Taught' },
        { value: 'other', label: 'Other' }
      ]}
    ]},
  { title: 'Your Skills', subtitle: 'What can you do today?', icon: '🛠️',
    fields: [
      { key: 'technical_skills', label: 'Technical Skills', type: 'tags', placeholder: 'e.g. Python, React, Data Analysis' },
      { key: 'creative_skills', label: 'Creative / Soft Skills', type: 'tags', placeholder: 'e.g. Design, Writing, Leadership' }
    ]},
  { title: 'Interests & Goals', subtitle: 'What drives you?', icon: '🎯',
    fields: [
      { key: 'interests', label: 'Interests', type: 'tags', placeholder: 'e.g. AI, Startups, Cybersecurity' },
      { key: 'career_goals', label: 'Career Goals', type: 'tags', placeholder: 'e.g. Build AI products, Lead a team' },
      { key: 'career_interest', label: 'Primary Career Interest', type: 'text', placeholder: 'e.g. Machine Learning, Product Design' }
    ]},
  { title: 'Preferences', subtitle: 'Your style and priorities', icon: '⚙️',
    fields: [
      { key: 'risk_tolerance', label: 'Risk Tolerance', type: 'range', min: 1, max: 10 },
      { key: 'work_life_balance', label: 'Work-Life Balance Priority', type: 'range', min: 1, max: 10 },
      { key: 'income_expectation', label: 'Income Expectation', type: 'select', options: [
        { value: 'low', label: 'Modest – Stability matters more' },
        { value: 'moderate', label: 'Moderate – Comfortable living' },
        { value: 'high', label: 'High – Want to earn well' },
        { value: 'very_high', label: 'Very High – Top earner goal' }
      ]},
      { key: 'dream_location', label: 'Dream City / Location', type: 'text', placeholder: 'e.g. San Francisco, London, Remote' }
    ]},
  { title: 'Personality', subtitle: 'Select traits that describe you', icon: '✨',
    fields: [
      { key: 'personality_traits', label: 'Your Traits', type: 'multi', options: ['Analytical', 'Creative', 'Practical', 'Ambitious', 'Innovative', 'Collaborative', 'Detail-oriented', 'Visionary', 'Risk-taker', 'Methodical', 'Leader', 'Independent'] }
    ]}
];

const adaMessages = [
  "Great start! Your basic info helps me model your future accurately.",
  "Nice skills! These are the building blocks of your career paths.",
  "Love it! Your interests will shape which futures I predict for you.",
  "Good choices. Risk tolerance really impacts your simulated outcomes.",
  "Almost done! Personality traits help me understand the real you."
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    age: '', country: '', education_level: '', technical_skills: [], creative_skills: [],
    interests: [], career_goals: [], career_interest: '', risk_tolerance: 5,
    work_life_balance: 5, income_expectation: '', dream_location: '',
    personality_traits: []
  });
  const [tagInputs, setTagInputs] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { fetchProfile } = useAuth();

  const updateField = (key, value) => setForm({ ...form, [key]: value });

  const addTag = (key) => {
    const value = tagInputs[key]?.trim();
    if (value && !form[key].includes(value)) {
      updateField(key, [...form[key], value]);
      setTagInputs({ ...tagInputs, [key]: '' });
    }
  };

  const removeTag = (key, idx) => {
    updateField(key, form[key].filter((_, i) => i !== idx));
  };

  const toggleMulti = (key, option) => {
    const current = form[key] || [];
    updateField(key, current.includes(option) ? current.filter(o => o !== option) : [...current, option]);
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      await api.post('/user/update', { ...form, onboarding_complete: true });
      await fetchProfile();
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const currentStep = steps[step];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 particle-bg pt-20 pb-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 w-full max-w-2xl relative">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,232,143,0.5), rgba(139,92,246,0.3), transparent)' }} />

        {/* Progress */}
        <div className="flex items-center gap-1 mb-8">
          {steps.map((_, i) => (
            <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i <= step ? 'bg-gradient-to-r from-aurora-green to-aurora-violet' : 'bg-aurora-surface-light'}`} />
          ))}
        </div>

        {/* Ada helper */}
        <div className="flex items-center gap-4 mb-6 p-4 bg-aurora-deep/60 rounded-xl border border-aurora-green/10">
          <AvatarAI message={adaMessages[step]} mood="happy" size="sm" name="Ada" />
          <div className="flex-1">
            <p className="text-aurora-muted text-xs leading-relaxed">{adaMessages[step]}</p>
          </div>
        </div>

        {/* Step Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">{currentStep.icon}</span>
          <div>
            <h2 className="text-xl font-display font-bold text-aurora-white">{currentStep.title}</h2>
            <p className="text-aurora-muted/50 text-xs">{currentStep.subtitle} • Step {step + 1} of {steps.length}</p>
          </div>
        </div>

        {/* Fields */}
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }} className="space-y-5">
            {currentStep.fields.map((field) => (
              <div key={field.key}>
                <label className="block text-aurora-muted text-xs font-mono uppercase tracking-wider mb-2">{field.label}</label>

                {field.type === 'text' || field.type === 'number' ? (
                  <input type={field.type} value={form[field.key]}
                    onChange={(e) => updateField(field.key, field.type === 'number' ? parseInt(e.target.value) || '' : e.target.value)}
                    className="cyber-input" placeholder={field.placeholder} />
                ) : field.type === 'select' ? (
                  <select value={form[field.key]} onChange={(e) => updateField(field.key, e.target.value)}
                    className="cyber-input appearance-none">
                    <option value="">Select...</option>
                    {field.options.map(opt => typeof opt === 'object'
                      ? <option key={opt.value} value={opt.value}>{opt.label}</option>
                      : <option key={opt} value={opt}>{opt}</option>
                    )}
                  </select>
                ) : field.type === 'tags' ? (
                  <div>
                    <div className="flex gap-2">
                      <input value={tagInputs[field.key] || ''}
                        onChange={(e) => setTagInputs({ ...tagInputs, [field.key]: e.target.value })}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag(field.key))}
                        className="cyber-input flex-1" placeholder={field.placeholder} />
                      <button onClick={() => addTag(field.key)}
                        className="px-4 py-2 bg-aurora-green/10 border border-aurora-green/30 rounded-xl text-aurora-green text-sm hover:bg-aurora-green/20">Add</button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {form[field.key].map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-aurora-green/10 border border-aurora-green/20 rounded-full text-xs text-aurora-green flex items-center gap-1.5">
                          {tag}
                          <button onClick={() => removeTag(field.key, i)} className="text-aurora-danger hover:text-red-400">×</button>
                        </span>
                      ))}
                    </div>
                  </div>
                ) : field.type === 'range' ? (
                  <div className="flex items-center gap-4">
                    <input type="range" min={field.min} max={field.max} value={form[field.key]}
                      onChange={(e) => updateField(field.key, parseInt(e.target.value))}
                      className="flex-1 accent-aurora-green" />
                    <span className="text-aurora-green font-display font-bold text-lg w-8 text-center">{form[field.key]}</span>
                  </div>
                ) : field.type === 'multi' ? (
                  <div className="flex flex-wrap gap-2">
                    {field.options.map(opt => (
                      <button key={opt} onClick={() => toggleMulti(field.key, opt)}
                        className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300 border ${
                          form[field.key].includes(opt)
                            ? 'bg-aurora-green/10 border-aurora-green/40 text-aurora-green'
                            : 'bg-aurora-surface border-white/[0.06] text-aurora-muted hover:border-aurora-green/20'
                        }`}>
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-white/[0.04]">
          <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
            className="cyber-button !py-2 !px-5 disabled:opacity-20">Back</button>
          {step < steps.length - 1 ? (
            <button onClick={() => setStep(step + 1)} className="cyber-button-solid !py-2.5 !px-6">Continue</button>
          ) : (
            <button onClick={handleFinish} disabled={loading}
              className="cyber-button-solid !py-2.5 !px-6 disabled:opacity-50">
              {loading ? 'Generating...' : '🚀 Launch Simulation'}
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
