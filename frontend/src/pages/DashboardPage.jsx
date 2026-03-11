import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import api from '../services/api';
import AvatarAI from '../components/AvatarAI';
import CareerCard from '../components/CareerCard';
import FinancialChart from '../components/FinancialChart';
import SkillRadarChart from '../components/SkillRadarChart';
import DecisionSimulator from '../components/DecisionSimulator';
import RealityCheck from '../components/RealityCheck';
import TimelineVisualization from '../components/TimelineVisualization';

const tabs = [
  { id: 'paths', label: 'Career Paths', icon: '🎯' },
  { id: 'timeline', label: 'Timeline', icon: '📅' },
  { id: 'financials', label: 'Financials', icon: '💰' },
  { id: 'skills', label: 'Skills Gap', icon: '📊' },
  { id: 'decisions', label: 'Decisions', icon: '⚡' },
  { id: 'reality', label: 'Reality Check', icon: '⚠️' }
];

const adaFeedback = {
  paths: "I've analyzed your profile and generated your most likely career paths. The top match has the highest alignment with your skills and ambitions!",
  timeline: "Here's your journey mapped out year by year. Click on any milestone to explore what that year looks like for you.",
  financials: "These income projections compare all your career paths. Notice how different choices compound over a decade!",
  skills: "This radar shows where you are versus where you need to be. Focus on the biggest gaps first for maximum impact.",
  decisions: "This is the fun part! Toggle different life decisions and watch how they dynamically reshape your future paths.",
  reality: "This is tough love time. Here's what happens if you take zero action versus following your best path."
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('paths');
  const [paths, setPaths] = useState([]);
  const [selectedPath, setSelectedPath] = useState(null);
  const [skillsGap, setSkillsGap] = useState([]);
  const [decisions, setDecisions] = useState([]);
  const [activeDecisions, setActiveDecisions] = useState([]);
  const [realityCheck, setRealityCheck] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [pathsRes, skillsRes, decisionsRes] = await Promise.all([
          api.post('/future/generate'),
          api.get('/future/skills-gap'),
          api.get('/simulation/decisions')
        ]);
        setPaths(pathsRes.data.paths || []);
        setSelectedPath(pathsRes.data.paths?.[0] || null);
        setSkillsGap(skillsRes.data.skillsGap || []);
        setDecisions(decisionsRes.data.decisions || []);
        setRealityCheck(pathsRes.data.realityCheck || null);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDecisionChange = useCallback(async (newDecisions) => {
    setActiveDecisions(newDecisions);
    try {
      const { data } = await api.post('/simulation/run', { decisions: newDecisions });
      if (data.modifiedPaths) setPaths(data.modifiedPaths);
      if (data.realityCheck) setRealityCheck(data.realityCheck);
    } catch (err) {
      console.error('Simulation error:', err);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center particle-bg pt-16">
        <div className="text-center">
          <AvatarAI message="Analyzing your profile and generating future paths..." mood="thinking" size="lg" name="Ada" />
          <p className="text-aurora-muted mt-4 animate-pulse">Simulating your future...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4 pb-8 particle-bg">
      <div className="max-w-7xl mx-auto">
        {/* Header with Ada */}
        <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
          <div className="flex-1">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-display font-bold gradient-text mb-2">Your Future Dashboard</motion.h1>
            <p className="text-aurora-muted">Welcome back, <span className="text-aurora-green">{user?.name}</span>. Here are your simulated future paths.</p>
          </div>
          
          {/* Ada floating helper */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}
            className="flex items-center gap-4 glass-card px-5 py-3 border-aurora-green/10">
            <AvatarAI
              message={adaFeedback[activeTab]}
              mood={activeTab === 'reality' ? 'concerned' : activeTab === 'decisions' ? 'happy' : 'idle'}
              size="sm"
              name="Ada"
              showWave
            />
            <div className="max-w-[200px]">
              <p className="text-aurora-muted text-xs leading-relaxed">{adaFeedback[activeTab]}</p>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 border ${
                activeTab === tab.id
                  ? 'bg-aurora-green/10 border-aurora-green/30 text-aurora-green'
                  : 'bg-aurora-surface/50 border-white/[0.04] text-aurora-muted hover:border-aurora-green/15 hover:text-aurora-white'
              }`}>
              <span className="mr-1.5">{tab.icon}</span>{tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          {activeTab === 'paths' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paths.map((path, i) => (
                <CareerCard key={i} path={path} index={i} isSelected={selectedPath?.career_title === path.career_title}
                  onSelect={() => setSelectedPath(path)} />
              ))}
            </div>
          )}

          {activeTab === 'timeline' && (
            <TimelineVisualization path={selectedPath} paths={paths} onSelectPath={setSelectedPath} />
          )}

          {activeTab === 'financials' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FinancialChart paths={paths} selectedPath={selectedPath} type="income" />
              <FinancialChart paths={paths} selectedPath={selectedPath} type="growth" />
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <SkillRadarChart skillsGap={skillsGap} />
              <div className="glass-card p-6">
                <h3 className="text-lg font-display font-bold text-aurora-white mb-4">Skills Breakdown</h3>
                <div className="space-y-3">
                  {skillsGap.map((s, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-24 text-xs text-aurora-muted truncate">{s.skill}</div>
                      <div className="flex-1 h-2 bg-aurora-deep rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-500" style={{
                          width: `${(s.current_level / s.required_level) * 100}%`,
                          background: `linear-gradient(to right, ${s.current_level >= s.required_level ? '#00e88f' : s.current_level >= s.required_level * 0.7 ? '#fbbf24' : '#f43f5e'}, ${s.current_level >= s.required_level ? '#00d4c8' : '#fb923c'})`
                        }} />
                      </div>
                      <div className="text-xs font-mono text-aurora-muted w-12 text-right">{s.current_level}/{s.required_level}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'decisions' && (
            <DecisionSimulator options={decisions} activeDecisions={activeDecisions} onDecisionChange={handleDecisionChange} />
          )}

          {activeTab === 'reality' && (
            <RealityCheck data={realityCheck} currentPaths={paths} />
          )}
        </motion.div>
      </div>
    </div>
  );
}
