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
        'hd-bg':          '#07070C',
        'hd-surface':     '#0D0D16',
        'hd-surface-2':   '#131320',
        'hd-accent':      '#34D399',
        'hd-accent-dark': '#059669',
        'hd-border':      'rgba(255,255,255,0.07)',
        'hd-text':        '#F4F4F5',
        'hd-muted':       '#A1A1AA',
        'hd-subtle':      '#52525B',
        /* compat aliases */
        'hd-green':      '#34D399',
        'hd-green-dark': '#059669',
        'hd-gray':       '#A1A1AA',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        tighter2: '-0.04em',
        tighter3: '-0.03em',
      },
      animation: {
        'fade-in':     'fadeIn 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
        'fade-in-up':  'fadeInUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards',
        'slide-right': 'slideRight 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        'blink':       'blink 1.2s step-end infinite',
        'pulse-slow':  'pulse 4s ease-in-out infinite',
        'shimmer':     'shimmer 2.4s linear infinite',
        'float':       'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(36px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideRight: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
