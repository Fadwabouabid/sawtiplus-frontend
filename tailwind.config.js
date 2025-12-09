/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        turquoise: '#74E3D6',
        aqua: '#C9F0EB',
        lavender: '#A88AD2',
        violet: '#6B3EA7',
        magenta: '#A10498',
      },
    },
  },
  plugins: [],
};
