/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fff8ec',
        latte: '#f2dfc4',
        caramel: '#d79052',
        coffee: '#5d3d2b',
        cocoa: '#8a5d3d',
        peach: '#ffb26b',
        sage: '#8aa37b'
      },
      boxShadow: {
        soft: '0 18px 45px rgba(93, 61, 43, 0.12)'
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans TC', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
