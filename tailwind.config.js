/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        // Every colour sampled from the client's own logo (profile.jpg) or Facebook banner (cover.jpg)
        ink: { DEFAULT: '#111915', 2: '#1a2520' }, // logo background black, tinted toward the leaf green
        leaf: { DEFAULT: '#9fe6cb', deep: '#1e6a52' }, // ACTION colour: logo leaves (#9ce4cc / #a8f0d8); deep = darkened for links on light
        sage: '#596c64',   // banner, darkest misty green (#596c64): muted text and lines
        mist: '#dfeae3',   // banner mist (#cce3d6) lifted: alternate section ground
        paper: '#f4f6f1',  // banner highlight (#f6f8f6) warmed: main ground
        stone: '#8f9391',  // logo mountains grey: hairlines and borders on dark
      },
      fontFamily: {
        display: ['Lexend', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Bitter', 'Georgia', 'serif'],
      },
      maxWidth: { wrap: '1220px' },
    },
  },
  plugins: [],
};
