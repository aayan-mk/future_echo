import { useState } from 'react';
import { motion } from 'framer-motion';

const impactIcons = { learn_ai: '🧠', start_startup: '🚀', move_abroad: '✈️', continue_studies: '📚', change_career: '🔄', build_network: '🤝', learn_design: '🎨', invest_early: '💰' };

export default function DecisionSimulator({ options, activeDecisions, onDecisionChange }) {
  const [localDecisions, setLocalDecisions] = useState(activeDecisions.map(d => d.decision || d));

  const toggleDecision = (id) => {
    const updated = localDecisions.includes(id) ? localDecisions.filter(d => d !== id) : [...localDecisions, id];
    setLocalDecisions(updated);
    onDecisionChange(updated.map(d => ({ decision: d, weight: 1 })));
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <h3 className="text-lg font-display font-bold text-aurora-white mb-2">Decision Simulator</h3>
        <p className="text-sm text-aurora-muted/50 mb-6">Toggle decisions and see how they dynamically change your future paths</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {options.map((opt) => {
            const active = localDecisions.includes(opt.id);
            return (
              <motion.button key={opt.id} whileTap={{ scale: 0.98 }} onClick={() => toggleDecision(opt.id)}
                className={`p-4 rounded-xl text-left transition-all duration-500 border ${
                  active ? 'bg-aurora-green/8 border-aurora-green/30 shadow-lg shadow-aurora-green/5' : 'bg-aurora-deep/50 border-white/[0.04] hover:border-aurora-green/10'}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xl">{impactIcons[opt.id] || '⚡'}</span>
                  <h4 className={`font-semibold text-sm ${active ? 'text-aurora-green' : 'text-aurora-muted'}`}>{opt.label}</h4>
                  <div className={`ml-auto w-10 h-5 rounded-full transition-all flex items-center ${active ? 'bg-aurora-green/20 justify-end' : 'bg-aurora-surface justify-start'}`}>
                    <div className={`w-4 h-4 rounded-full mx-0.5 transition-all ${active ? 'bg-aurora-green shadow-lg shadow-aurora-green/40' : 'bg-aurora-muted/30'}`} />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {opt.impacts?.salary_multiplier && (
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${opt.impacts.salary_multiplier >= 1 ? 'bg-aurora-success/10 text-aurora-success' : 'bg-aurora-danger/10 text-aurora-danger'}`}>
                      Salary {opt.impacts.salary_multiplier >= 1 ? '+' : ''}{((opt.impacts.salary_multiplier - 1) * 100).toFixed(0)}%
                    </span>
                  )}
                  {opt.impacts?.growth_boost && <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-aurora-teal/10 text-aurora-teal">Growth +{opt.impacts.growth_boost}%</span>}
                  {opt.impacts?.skills_added && <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-aurora-violet/10 text-aurora-violet">+{opt.impacts.skills_added.length} skills</span>}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
      {localDecisions.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 border-aurora-green/10">
          <h4 className="text-sm font-display font-bold text-aurora-green mb-3">Active Decisions ({localDecisions.length})</h4>
          <div className="flex flex-wrap gap-2">
            {localDecisions.map(d => {
              const opt = options.find(o => o.id === d);
              return (
                <span key={d} className="px-3 py-1 bg-aurora-green/10 border border-aurora-green/15 rounded-full text-xs text-aurora-green flex items-center gap-2">
                  {impactIcons[d]} {opt?.label || d}
                  <button onClick={() => toggleDecision(d)} className="text-aurora-danger hover:text-red-400">×</button>
                </span>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
