/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#D98A7B',
          dark: '#B86A5C',
          soft: '#F8DDD4',
        },
        cream: {
          DEFAULT: '#FBF5F0',
          2: '#F5EBE3',
        },
        ink: {
          DEFAULT: '#2A2320',
          2: '#5A4F49',
          3: '#8A7E76',
        },
        // Night theme tokens — warm dark, never pure black
        night: {
          DEFAULT: '#1B1714',   // page bg
          2: '#231D19',         // section alternation / card
          3: '#2E2622',         // raised card / hover
        },
        moon: {
          DEFAULT: '#F2D9D0',   // primary text on night
          2: '#C9B8AF',         // body text on night
          3: '#8E817A',         // meta on night
        },
        line: '#E8DDD4',
        'line-dark': '#3A302A',
        sale: '#C44A3A',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.18em',
      },
      maxWidth: {
        container: '1240px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(42, 35, 32, 0.04), 0 4px 12px rgba(42, 35, 32, 0.04)',
        lift: '0 2px 4px rgba(42, 35, 32, 0.05), 0 8px 24px rgba(42, 35, 32, 0.08)',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
        800: '800ms',
      },
    },
  },
  plugins: [],
}
