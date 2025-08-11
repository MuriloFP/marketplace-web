import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gray: {
          100: '#09090A',
          200: '#121214',
          400: '#29292E',
          700: '#7C7C8A',
          950: '#E1E1E6',
          black: '#000000',
        },
        brand: {
          'orange-base': '#f24d0d',
          'orange-dark': '#c43c08',
          'blue-light': '#d7eff9',
          'blue-base': '#5ec5fd',
          'blue-dark': '#0095e5',
        },
        base: {
          white: '#ffffff',
          background: '#fbf4f4',
          shape: '#f5eaea',
        },
        shape: {
          border: '#a0a0a0',
        },
        grayscale: {
          100: '#adadad',
          200: '#949494',
          300: '#666666',
          400: '#3d3d3d',
          500: '#1d1d1d',
        },
        semantic: {
          error: '#dc3545',
          success: '#28a745',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        action: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        title: ['DM Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'title-lg': ['28px', { lineHeight: '1.2', fontWeight: '700' }],
        'title-md': ['24px', { lineHeight: '1.2', fontWeight: '700' }],
        'title-sm': ['18px', { lineHeight: '1.2', fontWeight: '700' }],
        subtitle: ['16px', { lineHeight: '1.2', fontWeight: '600' }],
        body: ['16px', { lineHeight: '1.2', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.2', fontWeight: '400' }],
        'body-xs': ['12px', { lineHeight: '1.2', fontWeight: '400' }],
        'label-md': ['12px', { lineHeight: '1.2', fontWeight: '500' }],
        'label-sm': ['10px', { lineHeight: '1.2', fontWeight: '500' }],
        'action-md': ['16px', { lineHeight: '1.2', fontWeight: '500' }],
        'action-sm': ['14px', { lineHeight: '1.2', fontWeight: '500' }],
      },
      borderRadius: {
        'doc-sm': '20px',
      },
    },
  },
  plugins: [],
} satisfies Config


