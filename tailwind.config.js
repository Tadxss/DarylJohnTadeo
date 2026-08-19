/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        inklight: '#0F0F10',
        inkborder: '#27272A',
        bone: '#F4F4F3',
        signal: '#FF5A1F',
        muted: '#71717A',
      },
      fontFamily: {
        heading: ['"Geist Mono"', 'monospace'],
        body: ['"Geist Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

