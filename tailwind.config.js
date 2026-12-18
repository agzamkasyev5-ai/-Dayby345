/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dayby: {
          olive: '#5D604D',
          'olive-dark': '#494C3B',
          rose: '#F1B9B6',
          peach: '#FADFD3',
          cream: '#FBF3EE',
          coral: '#D67E78',
          card: '#F9F2EC',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Inter', 'Segoe UI', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
