/** JD Landscaping & Gardening: colours sampled from the logo (_fb-pack/images/profile.jpg) and banner (cover.jpg). */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#16201b', 2: '#1f2b25', 3: '#2b3832' }, // logo background black (#000), tinted toward the leaf green
        pine: { DEFAULT: '#2a6e56', dark: '#215846' },           // ACTION: the logo leaf (#a8f4d6) darkened until white text passes 4.5:1. Call, quote, links
        leaf: '#a8f4d6',                                         // logo leaves: accents on dark grounds, the action fill on dark sections
        mist: '#e3ece6',                                         // banner mist (#cce3d6) lifted: hero and alternate ground
        paper: '#f5f7f3',                                        // banner highlight (#f6f8f6), warmed: main ground
        sage: '#53655d',                                         // banner deep green (#596c64), nudged for 4.5:1 on paper: muted text
        fern: '#799996',                                         // banner mid green (#799996): drawn lines, ridge line
        stone: '#9a9e9b',                                        // logo mountain grey (#989898): hairlines on dark
      },
      fontFamily: {
        display: ['"Big Shoulders Display"', 'Arial Narrow', 'sans-serif'],
        body: ['"Work Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '1240px' },
    },
  },
  plugins: [],
};
