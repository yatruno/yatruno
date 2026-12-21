/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './main.jsx',
    './App.jsx',
    './components/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
    './data/**/*.{js,jsx,ts,tsx}',
  ],
  // Existing pages use a carefully styled global stylesheet. Keeping
  // Preflight disabled prevents Tailwind resets from unexpectedly changing it.
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        navy: '#153B65',
        'navy-dark': '#0F2B4C',
        sky: '#38A9E8',
        'sky-soft': '#EAF6FD',
        orange: '#FF914D',
        'orange-hover': '#F07B34',
        green: '#39A96B',
        'green-soft': '#E8F7EF',
        canvas: '#F7FAFD',
        ink: '#172B45',
        muted: '#718096',
        line: '#E2ECF5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 12px 32px rgba(21, 59, 101, 0.10)',
        soft: '0 4px 14px rgba(21, 59, 101, 0.06)',
      },
    },
  },
  plugins: [],
};
