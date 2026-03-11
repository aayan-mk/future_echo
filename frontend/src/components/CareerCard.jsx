import { motion } from 'framer-motion';

const riskColors = {
  low: 'text-aurora-success',
  medium: 'text-aurora-warning',
  high: 'text-aurora-ember',
  very_high: 'text-aurora-danger'
};

const categoryIcons = { tech: '💻', business: '📈', creative: '🎨', academic: '🎓', freelance: '🌍', science: '🧬', media: '🎥' };

export default function CareerCard({ path, index, isSelected, onSelect }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onSelect}
      className={`glass-card-hover p-6 cursor-pointer relative overflow-hidden ${
        isSelected ? 'border-aurora-green/30 shadow-lg shadow-aurora-green/5' : ''
      }`}>
      {isSelected && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-aurora-green via-aurora-teal to-aurora-violet" />
      )}
      <div className="flex items-start justify-between mb-4">
        <span className="text-2xl">{categoryIcons[path.category] || '🎯'}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-aurora-green bg-aurora-green/10 px-2 py-0.5 rounded">{path.probability}%</span>
          {index === 0 && <span className="text-[10px] font-mono bg-aurora-violet/20 text-aurora-violet px-2 py-0.5 rounded">TOP MATCH</span>}
        </div>
      </div>
      <h3 className="text-lg font-display font-bold text-aurora-white mb-2">{path.career_title}</h3>
      <p className="text-aurora-muted/60 text-xs mb-4 leading-relaxed line-clamp-2">{path.lifestyle_description}</p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-aurora-deep/60 rounded-lg p-2.5">
          <div className="text-[10px] text-aurora-muted/40 font-mono uppercase">Salary 2035</div>
          <div className="text-sm font-semibold text-aurora-success">${(path.estimated_salary_2035 || 0).toLocaleString()}</div>
        </div>
        <div className="bg-aurora-deep/60 rounded-lg p-2.5">
          <div className="text-[10px] text-aurora-muted/40 font-mono uppercase">Growth</div>
          <div className="text-sm font-semibold text-aurora-teal">{path.growth_rate}%</div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-aurora-muted/40 font-mono">RISK</span>
          <span className={`text-xs font-semibold ${riskColors[path.risk_level] || 'text-aurora-muted'}`}>
            {(path.risk_level || 'N/A').replace('_', ' ').toUpperCase()}
          </span>
        </div>
        <div className="text-[10px] text-aurora-muted/40">{path.required_skills?.length || 0} skills needed</div>
      </div>
      {path.required_skills?.length > 0 && (
        <div className="mt-3 pt-3 border-t border-white/[0.04]">
          <div className="flex flex-wrap gap-1">
            {path.required_skills.slice(0, 3).map((skill, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 bg-aurora-green/5 border border-aurora-green/10 rounded text-aurora-muted">{skill}</span>
            ))}
            {path.required_skills.length > 3 && <span className="text-[10px] px-2 py-0.5 text-aurora-muted/40">+{path.required_skills.length - 3}</span>}
          </div>
        </div>
      )}
    </motion.div>
  );
}
