import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: '#0d0d1a',
        'card-dark': '#12122a',
        'card-darker': '#080816',
        'neon-pink': '#ff007f',
        'neon-pink-light': '#ff3399',
        'neon-blue': '#007fff',
        'neon-blue-light': '#33aaff',
        'neon-purple': '#8000ff',
      },
      boxShadow: {
        'neon-pink': '0 0 20px rgba(255,0,127,0.5), 0 0 40px rgba(255,0,127,0.2)',
        'neon-blue': '0 0 20px rgba(0,127,255,0.5), 0 0 40px rgba(0,127,255,0.2)',
        'neon-pink-sm': '0 0 10px rgba(255,0,127,0.4)',
        'neon-blue-sm': '0 0 10px rgba(0,127,255,0.4)',
        'neon-purple-sm': '0 0 10px rgba(128,0,255,0.4)',
        'card': '0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-up-delay': 'slide-up 0.5s ease-out 0.1s both',
        'spin-slow': 'spin 3s linear infinite',
        'spin-reverse': 'spin-reverse 1.5s linear infinite',
        'pulse-pink': 'pulse-pink 2s ease-in-out infinite',
        'pulse-blue': 'pulse-blue 2.3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'scan': 'scan 2s linear infinite',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'pulse-pink': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(255,0,127,0.2)' },
          '50%': { boxShadow: '0 0 35px rgba(255,0,127,0.7), 0 0 60px rgba(255,0,127,0.3)' },
        },
        'pulse-blue': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(0,127,255,0.2)' },
          '50%': { boxShadow: '0 0 35px rgba(0,127,255,0.7), 0 0 60px rgba(0,127,255,0.3)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'scan': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
