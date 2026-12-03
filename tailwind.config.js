/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

module.exports = {
  content: ['./*.html', './resources/*.html', './js/*.js'],
  theme: {
    extend: {
      fontFamily: {
        // One variable family for everything: wide and heavy for OK,
        // true italics for GET MAD.
        sans: ['Archivo', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      colors: {
        // GRAMPS's design system (Dec 2, 2026) — DO NOT CHANGE:
        // black background, white type, fire-engine red accent, gold accent.
        ink: {
          DEFAULT: '#0a0a0a', // the page
          raised: '#131313',  // alternate bands
        },
        brand: {
          red: '#ce2029',          // fire-engine red: large type, buttons, accents only
          'red-bright': '#e3343d', // hover
          gold: '#d4af37',         // gold accent: fine for small text on ink
          'gold-light': '#e7c968',
          'gold-deep': '#8a6a1d',  // small gold text on white paper (resources/)
        },
      },
      fontSize: {
        // HERO LOCKUP — placeholder until GRAMPS approves the final hero.
        // 'hero-ok' is the size of OK ("keep as in current draft").
        'hero-ok': ['clamp(6.5rem, 25vw, 15rem)', { lineHeight: '0.9' }],
        'hero-getmad': ['clamp(2.85rem, 11vw, 6.6rem)', { lineHeight: '1' }],
      },
      maxWidth: {
        prose: '48rem',
      },
      keyframes: {
        ticker: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        ticker: 'ticker 45s linear infinite',
      },
    },
  },
  plugins: [
    // <html> starts as .no-js; an inline script in <head> swaps it to .js.
    // js:… styles apply only with JavaScript, no-js:… only without it.
    plugin(({ addVariant }) => {
      addVariant('js', '.js &');
      addVariant('no-js', '.no-js &');
    }),
  ],
};
