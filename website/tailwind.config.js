/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        // Command-center palette: deep void + phosphor accents
        void: {
          DEFAULT: '#05060A',
          50: '#0B0D14',
          100: '#0E1118',
          200: '#13161F',
          300: '#1A1E29',
          400: '#252937',
          500: '#383D4D',
        },
        ink: {
          DEFAULT: '#E6EAF2',
          dim: '#9DA5B8',
          mute: '#5C6478',
          ghost: '#363D4C',
        },
        phosphor: {
          DEFAULT: '#5EFF9F',
          50: '#E8FFF1',
          100: '#C7FFDC',
          200: '#9DFFC1',
          300: '#5EFF9F',
          400: '#22E882',
          500: '#00CC6A',
          600: '#00A356',
          glow: '#5EFF9F',
        },
        plasma: {
          DEFAULT: '#5DEFFF',
          50: '#E8FCFF',
          100: '#C2F6FF',
          200: '#8AEDFF',
          300: '#5DEFFF',
          400: '#00D9FF',
          500: '#00A3CC',
        },
        magenta: {
          DEFAULT: '#FF5DFF',
          400: '#FF5DFF',
          500: '#E22BE2',
        },
        warn: {
          DEFAULT: '#FFB800',
          400: '#FFB800',
        },
        crit: {
          DEFAULT: '#FF5557',
          400: '#FF5557',
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        sans: ['"Geist"', '"Inter Tight"', 'system-ui', 'sans-serif'],
        display: ['"Geist"', '"Inter Tight"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.04em' }],
      },
      letterSpacing: {
        widest: '0.18em',
      },
      borderRadius: {
        DEFAULT: '0.375rem',
        sm: '0.25rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
      },
      boxShadow: {
        'phosphor': '0 0 0 1px rgba(94,255,159,0.25), 0 8px 32px -8px rgba(94,255,159,0.18)',
        'phosphor-lg': '0 0 0 1px rgba(94,255,159,0.4), 0 16px 64px -16px rgba(94,255,159,0.35)',
        'plasma': '0 0 0 1px rgba(93,239,255,0.25), 0 8px 32px -8px rgba(93,239,255,0.18)',
        'panel': '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 30px 60px -20px rgba(0,0,0,0.6)',
      },
      animation: {
        'scanline': 'scanline 8s linear infinite',
        'grid-pan': 'gridPan 30s linear infinite',
        'cursor-blink': 'cursorBlink 1s steps(2) infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards',
        'phosphor-pulse': 'phosphorPulse 2.5s ease-in-out infinite',
        'orbit': 'orbit 22s linear infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'boot': 'boot 1.2s cubic-bezier(0.22,1,0.36,1) forwards',
      },
      keyframes: {
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        gridPan: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '60px 60px' },
        },
        cursorBlink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)', filter: 'blur(4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        phosphorPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(94,255,159,0.4)' },
          '50%': { boxShadow: '0 0 0 8px rgba(94,255,159,0)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(40px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(40px) rotate(-360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        boot: {
          '0%': { opacity: '0', transform: 'scale(0.98)', filter: 'blur(8px)' },
          '100%': { opacity: '1', transform: 'scale(1)', filter: 'blur(0)' },
        },
      },
      backgroundImage: {
        'grid': "linear-gradient(rgba(94,255,159,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(94,255,159,0.06) 1px, transparent 1px)",
        'grid-faint': "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
    },
  },
  plugins: [],
}
