/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0B0D10',
        inklight: '#14171B',
        inkborder: '#262A2F',
        bone: '#F2EFE9',
        signal: '#FF5A1F',
        muted: '#8A8F98',
      },
      fontFamily: {
        heading: ['Fraunces', 'serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

