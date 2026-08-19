/** @type {import('tailwindcss').Config} */

// Canonical Finch neutral scale — single source of truth lives in
// src/styles/tokens.css (--neutral-*). `ink`, `neutral`, and `surface`
// are aliases of that scale so both existing `ink-*` utilities and the
// token-system names resolve to the same colors.
const neutral = {
  0: '#FFFFFF',
  50: '#F7F8FA',
  100: '#EEF0F4',
  200: '#E2E5EB',
  300: '#CAD0DA',
  400: '#9AA3B2',
  500: '#6B7484',
  600: '#4B5260',
  700: '#353B47',
  800: '#23272F',
  900: '#15181D',
  950: '#0C0E12',
}

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: neutral,
        neutral,
        surface: neutral,
        // Finch Indigo / Purple brand scale — canonical per src/styles/tokens.css
        brand: {
          50: '#eef0fd',
          100: '#e3e7fb',
          200: '#cdd5f0',
          300: '#b3bfe6',
          400: '#9ba7dd',
          500: '#8395d6',
          600: '#5B5BD6',
          700: '#4A4AC4',
          800: '#3a3ab4',
          900: '#2a2aa3',
        },
        // Finch accent scale — orange/gold derived from brand
        accent: {
          50: '#fef6e9',
          100: '#fce5c4',
          200: '#f9cb88',
          300: '#f5ab4b',
          400: '#f2901f',
          500: '#d9760c',
          600: '#b35c08',
          700: '#8f4608',
          800: '#72390e',
          900: '#5e300f',
        },
        // Finch semantic colors — canonical per src/styles/tokens.css
        success: '#2E9E5B',
        warning: '#E0A106',
        error: '#D64545',
        info: '#2D8FD5',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
