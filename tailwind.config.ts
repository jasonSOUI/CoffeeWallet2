import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: 'rgb(var(--cw-surface) / <alpha-value>)',
        'surface-lowest': 'rgb(var(--cw-surface-lowest) / <alpha-value>)',
        'surface-low': 'rgb(var(--cw-surface-low) / <alpha-value>)',
        'surface-container': 'rgb(var(--cw-surface-container) / <alpha-value>)',
        'surface-high': 'rgb(var(--cw-surface-high) / <alpha-value>)',
        'surface-bright': 'rgb(var(--cw-surface-bright) / <alpha-value>)',
        'on-surface': 'rgb(var(--cw-on-surface) / <alpha-value>)',
        'on-surface-variant': 'rgb(var(--cw-on-surface-variant) / <alpha-value>)',
        primary: 'rgb(var(--cw-primary) / <alpha-value>)',
        'primary-container': 'rgb(var(--cw-primary-container) / <alpha-value>)',
        'on-primary': 'rgb(var(--cw-on-primary) / <alpha-value>)',
        secondary: 'rgb(var(--cw-secondary) / <alpha-value>)',
        'secondary-container': 'rgb(var(--cw-secondary-container) / <alpha-value>)',
        'outline-variant': 'rgb(var(--cw-outline-variant) / <alpha-value>)',
        danger: 'rgb(var(--cw-danger) / <alpha-value>)',
        success: 'rgb(var(--cw-success) / <alpha-value>)',
      },
      fontFamily: {
        headline: ['Outfit', '"Noto Sans TC"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['"Noto Sans TC"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        pass: '24px',
      },
    },
  },
  plugins: [],
} satisfies Config;
