import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip, Legend } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip, Legend);

const pathColors = [
  { bg: 'rgba(0, 232, 143, 0.12)', border: 'rgba(0, 232, 143, 0.8)' },
  { bg: 'rgba(139, 92, 246, 0.12)', border: 'rgba(139, 92, 246, 0.8)' },
  { bg: 'rgba(0, 212, 200, 0.12)', border: 'rgba(0, 212, 200, 0.8)' },
  { bg: 'rgba(224, 64, 160, 0.12)', border: 'rgba(224, 64, 160, 0.8)' },
  { bg: 'rgba(251, 191, 36, 0.12)', border: 'rgba(251, 191, 36, 0.8)' }
];

export default function FinancialChart({ paths, selectedPath, type = 'income' }) {
  if (!paths || paths.length === 0) {
    return <div className="glass-card p-6 flex items-center justify-center h-64"><p className="text-aurora-muted/50 text-sm">No data available</p></div>;
  }
  const years = ['2026', '2028', '2030', '2033', '2035'];
  const baseOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#94a3b8', font: { family: 'Inter', size: 10 }, usePointStyle: true, padding: 15 } },
      tooltip: { backgroundColor: 'rgba(10, 11, 26, 0.95)', titleFont: { family: 'Orbitron', size: 11 }, bodyFont: { family: 'Inter', size: 12 }, borderColor: 'rgba(0, 232, 143, 0.15)', borderWidth: 1 }
    },
    scales: {
      x: { ticks: { color: '#6b7280', font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: 'rgba(139, 92, 246, 0.04)' } },
      y: { ticks: { color: '#6b7280', font: { size: 10 }, callback: (v) => type === 'income' ? `$${(v/1000).toFixed(0)}k` : `${v}%` }, grid: { color: 'rgba(0, 232, 143, 0.04)' } }
    }
  };

  if (type === 'income') {
    return (
      <div className="glass-card p-6">
        <h3 className="text-lg font-display font-bold text-aurora-white mb-1">Income Projection</h3>
        <p className="text-xs text-aurora-muted/50 mb-4">Estimated annual income across career paths</p>
        <div className="h-72">
          <Line data={{ labels: years, datasets: paths.slice(0, 5).map((p, i) => ({
            label: p.career_title, data: p.timeline?.map(t => t.income) || [0,0,0,0,0],
            backgroundColor: pathColors[i].bg, borderColor: pathColors[i].border,
            fill: selectedPath?.career_title === p.career_title, tension: 0.4,
            borderWidth: selectedPath?.career_title === p.career_title ? 3 : 1.5,
            pointRadius: selectedPath?.career_title === p.career_title ? 5 : 3,
            pointBackgroundColor: pathColors[i].border
          }))}} options={{...baseOpts, plugins: {...baseOpts.plugins, tooltip: {...baseOpts.plugins.tooltip, callbacks: { label: (ctx) => `${ctx.dataset.label}: $${ctx.raw?.toLocaleString() || 0}` }}}}} />
        </div>
      </div>
    );
  }
  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-display font-bold text-aurora-white mb-1">Growth Rate Comparison</h3>
      <p className="text-xs text-aurora-muted/50 mb-4">Career growth potential by path</p>
      <div className="h-72">
        <Bar data={{
          labels: paths.slice(0, 5).map(p => p.career_title?.length > 15 ? p.career_title.substring(0, 15) + '...' : p.career_title),
          datasets: [{ label: 'Growth Rate %', data: paths.slice(0, 5).map(p => p.growth_rate),
            backgroundColor: paths.slice(0, 5).map((_, i) => pathColors[i].bg),
            borderColor: paths.slice(0, 5).map((_, i) => pathColors[i].border),
            borderWidth: 2, borderRadius: 8, barThickness: 40 }]
        }} options={{...baseOpts, plugins: { legend: { display: false }, tooltip: baseOpts.plugins.tooltip }, scales: {...baseOpts.scales, x: {...baseOpts.scales.x, grid: { display: false }}, y: {...baseOpts.scales.y, max: 100}}}} />
      </div>
    </div>
  );
}
