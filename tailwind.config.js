/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F172A',
        slateGray: '#64748B',
        accent: {
          DEFAULT: '#7C3AED',
          soft: '#F5F3FF',
          ring: 'rgba(124, 58, 237, 0.35)',
        },
        surface: '#FFFFFF',
        hairline: '#E2E8F0',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
      },
      letterSpacing: {
        tightish: '-0.02em',
        tighter2: '-0.035em',
      },
      maxWidth: {
        content: '1200px',
      },
      keyframes: {
        pulseRing: {
          '0%, 100%': {
            transform: 'scale(1)',
            opacity: '0.55',
            boxShadow: '0 0 0 0 rgba(124, 58, 237, 0.35)',
          },
          '50%': {
            transform: 'scale(1.04)',
            opacity: '1',
            boxShadow: '0 0 0 14px rgba(124, 58, 237, 0)',
          },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(16px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        growLine: {
          '0%': { transform: 'scaleY(0)' },
          '100%': { transform: 'scaleY(1)' },
        },
        sway: {
          '0%, 100%': { transform: 'rotate(-2.5deg)' },
          '50%': { transform: 'rotate(2.5deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'pulse-ring': 'pulseRing 2.6s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.6s ease-out both',
        'slide-in-left': 'slideInLeft 0.6s ease-out both',
        'slide-in-right': 'slideInRight 0.6s ease-out both',
        'grow-line': 'growLine 0.8s ease-out both',
        sway: 'sway 5s ease-in-out infinite',
        shimmer: 'shimmer 2.4s linear infinite',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.06)',
        lift: '0 12px 32px rgba(15, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
};
