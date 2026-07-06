/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#050505',
          800: '#090807',
          700: '#11100E',
        },
        gold: {
          accent: '#C9A46A',
          champagne: '#E7C78F',
          bronze: '#A8753B',
          border: 'rgba(201, 164, 106, 0.55)',
        },
        luxury: {
          white: '#F7F0E6',
          muted: '#B8A993',
        }
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        script: ['Great Vibes', 'cursive'],
        body: ['Cormorant Garamond', 'serif'],
      },
      backgroundImage: {
        'noise': 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.05%22/%3E%3C/svg%3E")',
        'luxury-gradient': 'radial-gradient(circle at center, #11100E 0%, #050505 100%)',
      }
    },
  },
  plugins: [],
}
