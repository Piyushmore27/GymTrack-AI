/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0D3B2E', dark: '#0a2e22', light: '#1a5c44' },
        accent: { DEFAULT: '#00C896', light: '#33d4ab', dark: '#009e77' },
        surface: { DEFAULT: '#f0f7f4', card: '#ffffff', dark: '#e8f2ee' },
        text: { primary: '#0D3B2E', secondary: '#4a7a6a', muted: '#8aaba0' }
      },
      fontFamily: {
        display: ['"Clash Display"', '"DM Sans"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-ring': 'pulseRing 2s infinite',
        'shimmer': 'shimmer 2s infinite'
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(20px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        pulseRing: { '0%,100%': { boxShadow: '0 0 0 0 rgba(0,200,150,0.4)' }, '50%': { boxShadow: '0 0 0 10px rgba(0,200,150,0)' } },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } }
      }
    }
  },
  plugins: []
}
