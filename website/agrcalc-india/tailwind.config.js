/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#2E7D32', dark: '#1B5E20', light: '#E8F5E9', foreground: '#FFFFFF' },
        accent: { DEFAULT: '#FF9800', dark: '#E65100', foreground: '#FFFFFF' },
        success: '#4CAF50',
        warning: '#FFC107',
        error: '#F44336',
        surface: '#F8F9FA',
        border: '#E0E0E0',
        muted: '#757575',
        foreground: '#212121',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans', 'sans-serif'],
        devanagari: ['Noto Sans Devanagari', 'sans-serif'],
        urdu: ['Noto Nastaliq Urdu', 'serif'],
      },
      container: { center: true, padding: '1rem', screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' } },
    },
  },
  plugins: [],
};
