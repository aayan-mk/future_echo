import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TimelineVisualization({ path, paths, onSelectPath }) {
  const [selectedYear, setSelectedYear] = useState(null);
  if (!path?.timeline) return <div className="glass-card p-8 text-center"><p className="text-aurora-muted/50">No timeline data. Generate your paths first.</p></div>;
  const timeline = path.timeline;
  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {paths.map((p, i) => (
          <button key={p._id || i} onClick={() => onSelectPath(p)}
            className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
              path.career_title === p.career_title
                ? 'bg-aurora-green/10 border-aurora-green/30 text-aurora-green'
                : 'bg-aurora-surface/50 border-white/[0.04] text-aurora-muted hover:border-aurora-green/10'}`}>
            {p.career_title}
          </button>
        ))}
      </div>
      <div className="glass-card p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">📅</span>
          <div>
            <h3 className="text-lg font-display font-bold text-aurora-white">{path.career_title} Timeline</h3>
            <p className="text-xs text-aurora-muted/50">Your journey from 2025 to 2035</p>
          </div>
        </div>
        <div className="relative mb-8">
          <div className="h-1 bg-aurora-surface rounded-full">
            <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-aurora-green via-aurora-teal to-aurora-violet rounded-full" />
          </div>
          <div className="flex justify-between mt-2">
            {timeline.map((stage, i) => (
              <motion.button key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }} onClick={() => setSelectedYear(selectedYear === stage.year ? null : stage.year)}
                className="relative flex flex-col items-center group cursor-pointer">
                <div className={`w-4 h-4 rounded-full -mt-2.5 transition-all ${
                  selectedYear === stage.year ? 'bg-aurora-green scale-150 shadow-lg shadow-aurora-green/40' : 'bg-aurora-surface border-2 border-aurora-green group-hover:bg-aurora-green/50'}`} />
                <span className={`text-xs font-mono mt-2 transition-colors ${selectedYear === stage.year ? 'text-aurora-green font-bold' : 'text-aurora-muted/50'}`}>{stage.year}</span>
              </motion.button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          {selectedYear ? (
            <motion.div key={selectedYear} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              {timeline.filter(s => s.year === selectedYear).map((stage, i) => (
                <div key={i} className="bg-aurora-deep/80 rounded-xl p-6 border border-aurora-green/10">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-2xl font-display font-bold text-aurora-green">{stage.year}</div>
                      <div className="text-sm text-aurora-muted">{stage.career_stage}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-aurora-muted/40 font-mono">INCOME</div>
                      <div className="text-lg font-display font-bold text-aurora-success">${(stage.income || 0).toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-2">Skills Acquired</div>
                      <div className="flex flex-wrap gap-1">
                        {(stage.skills_acquired || []).map((s, j) => <span key={j} className="text-xs px-2 py-0.5 bg-aurora-green/10 rounded text-aurora-green">{s}</span>)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-2">Life Events</div>
                      <ul className="space-y-1">
                        {(stage.life_events || []).map((e, j) => <li key={j} className="text-xs text-aurora-muted flex items-start gap-1.5"><span className="text-aurora-violet mt-0.5">▸</span>{e}</li>)}
                      </ul>
                    </div>
                    <div>
                      <div className="text-[10px] text-aurora-muted/40 font-mono uppercase mb-2">Location</div>
                      <div className="text-sm text-aurora-muted flex items-center gap-1.5">📍 {stage.location}</div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 text-aurora-muted/50 text-sm">
              Click on a year node above to explore your future at that point
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
        {timeline.map((stage, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedYear(stage.year)}
            className={`glass-card p-4 cursor-pointer transition-all hover:border-aurora-green/15 ${selectedYear === stage.year ? 'border-aurora-green/30' : ''}`}>
            <div className="text-lg font-display font-bold text-aurora-green mb-1">{stage.year}</div>
            <div className="text-[10px] text-aurora-muted/40 mb-2">{stage.career_stage}</div>
            <div className="text-sm font-semibold text-aurora-success">${(stage.income || 0).toLocaleString()}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
