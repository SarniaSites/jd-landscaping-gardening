# JD Landscaping & Gardening — website

A one-page draft site: plain HTML, Tailwind CSS v3 compiled into a single stylesheet, and a little vanilla JavaScript. It has no frameworks and loads nothing from a CDN.

```
index.html            the site (hero, services explorer, "Back to natural" job, before/after, recent work, Jacksons, about, reviews, how a job works, contact)
thanks.html           shown after the quote form is sent
404.html              page-not-found
assets/css/styles.css compiled Tailwind (committed; rebuild with npm run build)
assets/js/main.js     menu, hero entrance, services tabs, scroll wipe, before/after slider, gallery + lightbox, form checks
assets/fonts/         self-hosted Big Shoulders Display + Work Sans (woff2) with their OFL licences
images/brand/         logo-dark / logo-light (cut from the original logo, background removed)
images/work/          job photos, each as name.webp (large) + name-sm.webp (small)
images/               favicons, og-image.jpg (share card), site.webmanifest
src/input.css         Tailwind source and all custom styles
tailwind.config.js    brand colours (named by role) and fonts
_fb-pack/             the Facebook source pack (not published: GitHub Pages skips folders starting with _)
_shots/               desktop + mobile screenshots for the team
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#16201b` | text, dark bands (logo black, tinted green) |
| pine | `#2a6e56` | **action colour**: call/quote buttons, links (logo leaf, darkened) |
| leaf | `#a8f4d6` | accents and buttons on dark grounds (logo leaves) |
| mist | `#e3ece6` | hero and alternate sections (banner mist) |
| paper | `#f5f7f3` | main background (banner highlight) |
| sage | `#53655d` | muted text (banner deep green) |
| fern | `#799996` | drawn ridge lines (banner mid green) |
| stone | `#9a9e9b` | hairlines on dark (logo mountain grey) |

Fonts: **Big Shoulders Display** (headings) and **Work Sans** (body), both OFL. The logo was **not redrawn**: the 2048px original is sharp, so it was cut out of its black background in two colourways. The ridge shape used across the site (hero photo edge, dark band edges, the steps line) follows the logo's mountain.

## Editing

- **Text:** edit `index.html` directly (thanks/404 have their own files).
- **Colours:** change `tailwind.config.js`, then `npm install && npm run build`.
- **Add a work photo:** save `name.webp` (~1600px wide) and `name-sm.webp` (~800px) in `images/work/`, then copy one `<figure>` in the `#strip` block in `index.html` and change the file names, alt text and caption. The lightbox picks it up automatically.
- **Before/after:** each pair is `images/work/<key>-before(-sm).webp` and `<key>-after(-sm).webp`. Add a `pair-btn` button with `data-pair="<key>"`, and its alt text in the `pairs` object in `assets/js/main.js`.
- **Services:** each tab is a `svc-tab` button followed by its `svc-panel` in `index.html`.
- **Hours:** the Facebook page lists no opening hours, so none are shown. Add them to the contact section once the client confirms them.

## Going live — checklist

- [ ] Replace the two placeholder review cards with real reviews (only one written review was in the pack), or remove them
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`
- [ ] Switch the form from the team's email (formsubmit.co/toby1@greggs.org) to jdlandscapegardens@gmail.com and activate FormSubmit
- [ ] Confirm the phone number (07781 117486, taken from the Facebook banner) and email; get Josh to sign off the services wording and the service groupings
- [ ] Assumptions to check: "Josh" as the contact name (from the review); area shown as "across Guernsey" (the page only says "local"); the 25-year guarantee is quoted from their own Jacksons fencing advert; the "Back to natural" step photos are assumed to be the same garden
- [ ] Left out: the City & Guilds logo on the banner (we couldn't confirm what it covers), the Jacksons advert graphic itself, the electrics/plumbing part of the shed photo, and the trampoline mention
- [ ] 404.html uses relative paths, so it only looks right at the site root; on the final domain, consider absolute paths
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
