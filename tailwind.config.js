/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        void: '#000000',
        surface: '#0A0A0C',
        elevated: '#111115',
      },
      borderColor: {
        subtle: 'rgba(255,255,255,0.08)',
        'subtle-hover': 'rgba(255,255,255,0.14)',
      },
      boxShadow: {
        'glow-cyan': '0 0 40px -12px rgba(6, 182, 212, 0.35)',
        'glow-emerald': '0 0 40px -12px rgba(16, 185, 129, 0.35)',
        'glow-indigo': '0 0 40px -12px rgba(99, 102, 241, 0.35)',
      },
    },
  },
  plugins: [],
};
