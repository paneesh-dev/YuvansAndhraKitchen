/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#701C20',
          dark: '#4D1013',
          deep: '#5A1418',
          light: '#8B2025',
        },
        burgundy: {
          DEFAULT: '#8B2025',
          soft: '#A12A30',
        },
        gold: {
          DEFAULT: '#C49A50',
          light: '#DFBE7E',
          dark: '#9E7734',
          pale: '#EEDBB4',
        },
        cream: {
          DEFAULT: '#F6EBD3',
          light: '#FBF5E8',
          warm: '#EFE0BF',
          parchment: '#F4E6C8',
        },
        brown: {
          DEFAULT: '#351B17',
          muted: '#5D3A33',
          soft: '#7A544B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        heritage: '0 14px 40px -12px rgba(53, 27, 23, 0.16)',
        gold: '0 10px 30px -8px rgba(196, 154, 80, 0.35)',
        card: '0 10px 28px -10px rgba(53, 27, 23, 0.12)',
      },
    },
  },
  plugins: [],
};
