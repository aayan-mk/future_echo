import { motion } from 'framer-motion';

export default function RealityCheck({ data, currentPaths }) {
  if (!data) return null;
  const topPath = currentPaths?.[0];
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-8 border-aurora-danger/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-aurora-danger/5 to-transparent" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">⚠️</span>
            <h3 className="text-xl font-display font-bold text-aurora-danger">Reality Check</h3>
          </div>
          <p className="text-aurora-muted text-sm leading-relaxed mb-6">{data.warning_message}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-aurora-deep/80 rounded-xl p-4 border border-aurora-danger/15">
              <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-1">No Action Income</div>
              <div className="text-lg font-display font-bold text-aurora-danger">${Math.round(data.no_action_income).toLocaleString()}</div>
              {topPath && <div className="text-[10px] text-aurora-muted/40 mt-1">vs <span className="text-aurora-success">${(topPath.estimated_salary_2035 || 0).toLocaleString()}</span></div>}
            </div>
            <div className="bg-aurora-deep/80 rounded-xl p-4 border border-aurora-danger/15">
              <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-1">Stagnant Career</div>
              <div className="text-sm font-semibold text-aurora-danger mt-1">{data.no_action_career}</div>
            </div>
            <div className="bg-aurora-deep/80 rounded-xl p-4 border border-aurora-danger/15">
              <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-1">Limited Skills</div>
              <div className="flex flex-wrap gap-1 mt-1">
                {(data.no_action_skills || []).map((s, i) => <span key={i} className="text-xs px-2 py-0.5 bg-aurora-danger/10 rounded text-aurora-danger">{s}</span>)}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      {topPath && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-8 border-aurora-success/15">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">✅</span>
            <h3 className="text-xl font-display font-bold text-aurora-success">With Action</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-aurora-deep/80 rounded-xl p-4 border border-aurora-success/15">
              <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-1">Projected Income</div>
              <div className="text-lg font-display font-bold text-aurora-success">${(topPath.estimated_salary_2035 || 0).toLocaleString()}</div>
              <div className="text-[10px] text-aurora-muted/40 mt-1"><span className="text-aurora-success">+{Math.round(((topPath.estimated_salary_2035 || 0) / data.no_action_income - 1) * 100)}%</span></div>
            </div>
            <div className="bg-aurora-deep/80 rounded-xl p-4 border border-aurora-success/15">
              <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-1">Career Path</div>
              <div className="text-sm font-semibold text-aurora-success mt-1">{topPath.career_title}</div>
              <div className="text-[10px] text-aurora-muted/40 mt-1">Growth: {topPath.growth_rate}%</div>
            </div>
            <div className="bg-aurora-deep/80 rounded-xl p-4 border border-aurora-success/15">
              <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-1">Acquired Skills</div>
              <div className="flex flex-wrap gap-1 mt-1">
                {(topPath.required_skills || []).slice(0, 4).map((s, i) => <span key={i} className="text-xs px-2 py-0.5 bg-aurora-success/10 rounded text-aurora-success">{s}</span>)}
              </div>
            </div>
          </div>
        </motion.div>
      )}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-center py-8">
        <p className="text-aurora-muted/60 text-sm max-w-lg mx-auto">
          The difference between these futures comes down to the <span className="text-aurora-green font-semibold">decisions you make today</span>. Every skill compounds over the next decade.
        </p>
      </motion.div>
    </div>
  );
}
