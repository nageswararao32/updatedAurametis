/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
      },
      colors: {
        ngt: {
          blue: 'rgb(37 99 235)',     // #2563EB
          accent: 'rgb(249 115 22)',   // #F97316 (orange)
          dark: '#0F172A',
          light: '#F8FAFC',
          success: '#10B981',
          pink: '#EC4899',
        },
      },
    },
  },
  // plugins: [], // add later if needed
}