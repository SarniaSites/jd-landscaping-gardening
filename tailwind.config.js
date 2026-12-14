/** JD Landscaping & Gardening
 *  Colours sampled from the logo (_fb-pack/images/profile.jpg), the banner (cover.jpg)
 *  and the finished turf-and-slab job (img-001.jpg). Named by role. */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#17201c', 2: '#1f2b26', 3: '#2c3a33' }, // logo ground (#000) tinted toward the banner's deep green: text, dark bands
        mint: { DEFAULT: '#a8f4d6', deep: '#86e3c0' },            // ACTION: the logo leaves. Call / quote buttons (with ink text), accents on dark
        leaf: '#2b6a55',                                          // logo leaf darkened to 5.5:1 on paper: links and small accents on light grounds
        mist: '#cce3d6',                                          // banner mist (#cce3d6): the fencing band
        paper: { DEFAULT: '#f2f0ea', 2: '#e8e5dc' },              // porcelain slab in img-001 (#c7c5b9) lifted: main ground
        slab: '#c7c5b9',                                          // porcelain slab: hairlines and frames on light
        sage: '#55665e',                                          // banner deep green (#596c64): muted text, 5.4:1 on paper
        stone: '#969696',                                         // logo mountain grey: hairlines and drawings on dark
      },
      fontFamily: {
        display: ['Lexend', 'Trebuchet MS', 'sans-serif'],         // geometric, wide capitals like the LANDSCAPING lettering
        body: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      maxWidth: { wrap: '1240px' },
    },
  },
  plugins: [],
};
