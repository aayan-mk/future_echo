/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'aurora': {
          'void': '#05050f',
          'deep': '#0a0b1a',
          'dark': '#0e1025',
          'surface': '#121430',
          'surface-light': '#1a1d42',
          'panel': '#16183d',
          'green': '#00e88f',
          'green-dim': '#00b870',
          'teal': '#00d4c8',
          'violet': '#8b5cf6',
          'violet-dim': '#6d42d4',
          'magenta': '#e040a0',
          'magenta-dim': '#b83080',
          'pink': '#f472b6',
          'blue': '#38bdf8',
          'gold': '#fbbf24',
          'ember': '#fb923c',
          'white': '#eef2ff',
          'muted': '#94a3b8',
          'glow': '#00e88f22',
          'success': '#00e88f',
          'warning': '#fbbf24',
          'danger': '#f43f5e',
        }
      },
      fontFamily: {
        'display': ['Orbitron', 'monospace'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'aurora-shift': 'aurora-shift 8s ease-in-out infinite',
        'text-shimmer': 'text-shimmer 3s ease-in-out infinite',
        'border-glow': 'border-glow 3s ease-in-out infinite',
        'orbit': 'orbit 8s linear infinite',
        'breathe': 'breathe 3s ease-in-out infinite',
        'avatar-idle': 'avatar-idle 4s ease-in-out infinite',
        'ring-pulse': 'ring-pulse 2s ease-out infinite',
        'wave': 'wave 2s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 232, 143, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 232, 143, 0.4)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'aurora-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'text-shimmer': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'border-glow': {
          '0%, 100%': { borderColor: 'rgba(0, 232, 143, 0.2)' },
          '33%': { borderColor: 'rgba(139, 92, 246, 0.4)' },
          '66%': { borderColor: 'rgba(224, 64, 160, 0.3)' },
        },
        'orbit': {
          '0%': { transform: 'rotate(0deg) translateX(60px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(60px) rotate(-360deg)' },
        },
        'breathe': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.05)', opacity: '1' },
        },
        'avatar-idle': {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '25%': { transform: 'translateY(-4px) scale(1.01)' },
          '75%': { transform: 'translateY(2px) scale(0.99)' },
        },
        'ring-pulse': {
          '0%': { transform: 'scale(0.95)', opacity: '0.7' },
          '50%': { transform: 'scale(1.05)', opacity: '0.3' },
          '100%': { transform: 'scale(1.15)', opacity: '0' },
        },
        'wave': {
          '0%, 100%': { height: '8px' },
          '50%': { height: '24px' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(rgba(0, 232, 143, 0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.02) 1px, transparent 1px)',
        'aurora-gradient': 'linear-gradient(135deg, #00e88f, #00d4c8, #8b5cf6, #e040a0)',
      },
      backgroundSize: {
        'grid': '60px 60px',
        '300%': '300% 300%',
      },
    },
  },
  plugins: [],
}
