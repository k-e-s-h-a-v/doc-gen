module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        light: {
          bg: '#F5F5F0',
          accent1: '#E6D8C3',
          accent2: '#C2A68C',
          accent3: '#5D866C',
        },
        dark: {
          bg: '#000B58',
          accent1: '#003161',
          accent2: '#006A67',
          accent3: '#FDEB9E',
        },
      },
    },
  },
  plugins: [],
};
