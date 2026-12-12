# JD Landscaping & Gardening — website

First-draft website by SarniaSites. Plain HTML with Tailwind CSS v3 (compiled and committed), a little vanilla JavaScript, and self-hosted fonts. No frameworks and nothing loaded from a CDN.

## Folder layout

```
index.html            the whole site (one page: hero, services, recent work, before/after, quote form)
thanks.html           shown after the quote form is sent
404.html              page-not-found
assets/css/styles.css compiled Tailwind (do not edit by hand; run npm run build)
assets/js/main.js     header, mobile menu, services tabs, lightbox, before/after slider, form checks
assets/fonts/         Lexend + Bitter woff2 files and their OFL licences
images/brand/         logo (transparent PNG/WebP, plus logo.svg wrapping it)
images/work/          job photos, each as name.webp (~1600px) and name-sm.webp (~800px)
images/               favicons, og-image.jpg (share card), site.webmanifest
src/input.css         Tailwind source and the site's own CSS
tailwind.config.js    brand colours (named by role) and fonts
sitemap.xml, robots.txt
_fb-pack/             the Facebook research pack (not published: folder starts with _)
_shots/               screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#111915` | header, dark sections, text (logo background, tinted green) |
| ink-2 | `#1a2520` | quote section ground |
| leaf | `#9fe6cb` | the action colour: Call buttons, links on dark (logo leaves) |
| leaf-deep | `#1e6a52` | links and ticks on light backgrounds |
| sage | `#596c64` | muted text (banner) |
| mist | `#dfeae3` | before/after section ground (banner mist) |
| paper | `#f4f6f1` | main background (banner highlight) |
| stone | `#8f9391` | hairlines (logo mountains) |

Fonts: **Lexend** (headings; wide, sturdy capitals that sit well with the logo lettering) and **Bitter** (body; a warm slab serif). Both OFL, self-hosted from @fontsource.

Logo: the original is large and sharp (2048px) but on a black square, so it was cut out onto a transparent background rather than redrawn. It works on dark grounds only, which is why the header and footer are dark. The favicon is a simplified mark (mountain and leaves) drawn from the logo; ask the client if they have a vector logo file.

## Editing

- **Text:** edit `index.html` (and `thanks.html` / `404.html`).
- **Colours or fonts:** `tailwind.config.js` and `src/input.css`, then `npm install && npm run build`.
- **Add a work photo:** export it as `images/work/name.webp` (1600px wide) and `name-sm.webp` (800px), then copy one `<figure class="shot ...">` block in the Recent work section and change `data-full`, `src`, `alt` and the caption. The lightbox picks it up automatically.
- **Services:** each area is a `role="tabpanel"` block in the What we do section; its button sits above in the `role="tablist"`.
- **Before/after:** the two pairs are set in `assets/js/main.js` (`pairs`) and the first pair's images in `index.html`. Pairs must be the same view, before and after.
- **Opening hours:** none in the pack, so there are none on the site. Add them to the contact section once the client confirms.

## Going live (checklist)

SarniaSites charges a one-time fee and the client owns everything.

- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Create a free Cloudflare account in the client's name; connect this repo to Cloudflare Pages (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap `https://sarniasites.github.io/jd-landscaping-gardening/` for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`
- [ ] Switch the form from the team's email to `jdlandscapegardens@gmail.com` and activate FormSubmit (first submission sends a confirmation email)
- [ ] Confirm phone (07781 117486, read from the Facebook banner) and email; get Josh to sign off the services wording
- [ ] Optional: transfer the repo to the client's own GitHub

### Assumptions to confirm with the client

- Phone number taken from the cover banner image, not from text.
- "City & Guilds" shown in the hero because the banner carries the City & Guilds logo; confirm what the qualification is.
- "Jacksons recommended installers" and the 25-year rot and insect guarantee come from their fencing graphic; the guarantee is Jacksons' product guarantee.
- "Across Guernsey": the page says "local"; no parishes listed.
- Bay hedging caption based on the post ("Holly bushes removed and bays planted").
- Left out: the one review (the site needs 3+ for a testimonials section), review and follower counts, and the fencing promo graphic (text-on-image). No hours or address in the pack (mobile trade), so no map.

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
