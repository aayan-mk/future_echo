import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function SkillRadarChart({ skillsGap }) {
  if (!skillsGap || skillsGap.length === 0) {
    return <div className="glass-card p-6 flex items-center justify-center h-64"><p className="text-aurora-muted/50 text-sm">No skills data available</p></div>;
  }
  const data = {
    labels: skillsGap.map(s => s.skill),
    datasets: [
      {
        label: 'Current Level',
        data: skillsGap.map(s => s.current_level),
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
        borderColor: 'rgba(139, 92, 246, 0.7)',
        pointBackgroundColor: 'rgba(139, 92, 246, 1)',
        pointBorderColor: '#eef2ff',
        borderWidth: 2
      },
      {
        label: 'Required Level',
        data: skillsGap.map(s => s.required_level),
        backgroundColor: 'rgba(0, 232, 143, 0.1)',
        borderColor: 'rgba(0, 232, 143, 0.7)',
        pointBackgroundColor: 'rgba(0, 232, 143, 1)',
        pointBorderColor: '#eef2ff',
        borderWidth: 2
      }
    ]
  };
  const options = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#94a3b8', font: { family: 'Inter', size: 11 }, padding: 20, usePointStyle: true } }
    },
    scales: {
      r: {
        beginAtZero: true, max: 10,
        ticks: { stepSize: 2, color: '#4b5563', backdropColor: 'transparent', font: { size: 9 } },
        grid: { color: 'rgba(0, 232, 143, 0.05)' },
        angleLines: { color: 'rgba(139, 92, 246, 0.06)' },
        pointLabels: { color: '#d1d5db', font: { family: 'Inter', size: 10 } }
      }
    }
  };
  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-display font-bold text-aurora-white mb-4">Skills Radar</h3>
      <div className="h-80"><Radar data={data} options={options} /></div>
    </div>
  );
}
