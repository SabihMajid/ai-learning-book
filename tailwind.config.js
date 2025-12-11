/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Source Serif Pro"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Neo Academic Dark Theme
        'dark-bg': '#0B1220',
        'dark-surface': '#0F1724',
        'dark-accent': '#00A8FF',
        // Light Theme
        'light-bg': '#F8FAFC',
        'light-surface': '#FFFFFF',
        'light-accent': '#0066CC',
      },
      spacing: {
        '128': '32rem', // For sidebar width
      }
    },
  },
  plugins: [],
}