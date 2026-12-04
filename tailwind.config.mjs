/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#bae0ff',
          300: '#7cc4ff',
          400: '#36a3ff',
          500: '#0c8ce9',
          600: '#006fc4',
          700: '#00589e',
          800: '#054a81',
          900: '#0a3f6a',
          950: '#082744',
        },
        sap: {
          blue: '#0073C5',
          darkblue: '#003B6B',
          lightblue: '#0096D6',
          gray: '#F2F2F2',
          darkgray: '#4A4A4A',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#1E1E2E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            '--tw-prose-body': theme('colors.slate.700'),
            '--tw-prose-headings': theme('colors.slate.900'),
            '--tw-prose-links': theme('colors.primary.600'),
            '--tw-prose-code': theme('colors.primary.700'),
            '--tw-prose-pre-bg': theme('colors.slate.900'),
            '--tw-prose-pre-code': theme('colors.slate.100'),
            '--tw-prose-blockquote-border': theme('colors.primary.300'),
            '--tw-prose-hr': theme('colors.slate.200'),
            maxWidth: 'none',
          },
        },
        dark: {
          css: {
            '--tw-prose-body': theme('colors.slate.300'),
            '--tw-prose-headings': theme('colors.white'),
            '--tw-prose-links': theme('colors.primary.400'),
            '--tw-prose-code': theme('colors.primary.300'),
            '--tw-prose-pre-bg': theme('colors.slate.950'),
            '--tw-prose-pre-code': theme('colors.slate.100'),
            '--tw-prose-blockquote-border': theme('colors.primary.600'),
            '--tw-prose-hr': theme('colors.slate.700'),
          },
        },
      }),
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};