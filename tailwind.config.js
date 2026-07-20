/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: {
          DEFAULT: '#0B0914',
          50: '#1A1428',
          100: '#130F23',
          900: '#0B0914',
          950: '#070510',
        },
        card: '#130F23',
        sun: {
          DEFAULT: '#FACC15',
          soft: '#FEF08A',
        },
        rose: {
          glow: '#EC4899',
        },
        neon: {
          DEFAULT: '#A855F7',
          soft: '#C084FC',
        },
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Clash Display', 'Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(250, 204, 21, 0.45)',
        'glow-rose': '0 0 60px -15px rgba(236, 72, 153, 0.5)',
        'glow-neon': '0 0 60px -15px rgba(168, 85, 247, 0.5)',
        card: '0 10px 40px -20px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(rgba(168,85,247,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.06) 1px, transparent 1px)',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
