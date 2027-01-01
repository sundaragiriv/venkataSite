/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Architect Zero Brand System
        az: {
          black:    '#060F1F',
          deep:     '#081529',
          surface:  '#0D1F3B',
          card:     '#12284A',
          border:   'rgba(111, 211, 255, .2)',
          muted:    '#8FA7C9',
          subtle:   '#A9BFDD',
          text:     '#EAF2FF',
          white:    '#ffffff',
          // Brand colours
          electric: '#7FC4FF',
          signal:   '#FF8FA0',
          gold:     '#FFD27A',
          green:    '#5EE6B0',
          indigo:   '#9DB0FF',
          purple:   '#C0A6FF',
          amber:    '#FFC46B',
          red:      '#FF8FA0',
          cyan:     '#7FC4FF',
        },
        // Domain colours
        domain: {
          d0: '#7FC4FF',
          d1: '#9DB0FF',
          d2: '#C0A6FF',
          d3: '#5EE6B0',
          d4: '#FFC46B',
          d5: '#FF8FA0',
          d6: '#6FE3F0',
        },
      },
      fontFamily: {
        display: ['Instrument Serif', 'Georgia', 'serif'],
        body:    ['Archivo', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
      },
      animation: {
        'pulse-slow':  'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'fade-up':     'fadeUp 0.5s ease forwards',
        'scan':        'scan 3s linear infinite',
        'glow-pulse':  'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        scan: {
          '0%':   { top: '0%' },
          '100%': { top: '100%' },
        },
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 8px #00e5ff44' },
          '50%':     { boxShadow: '0 0 20px #00e5ff88' },
        },
      },
      backgroundImage: {
        'grid-pattern': `
          linear-gradient(rgba(111, 211, 255, .2) 1px, transparent 1px),
          linear-gradient(90deg, rgba(111, 211, 255, .2) 1px, transparent 1px)
        `,
        'az-gradient': 'linear-gradient(135deg, #060F1F 0%, #081529 50%, #0D1F3B 100%)',
      },
      backgroundSize: {
        'grid': '64px 64px',
      },
      boxShadow: {
        'electric': '0 0 20px #00e5ff33',
        'signal':   '0 0 20px #ff3d7133',
        'gold':     '0 0 20px #ffd60a33',
      },
    },
  },
  plugins: [],
};
