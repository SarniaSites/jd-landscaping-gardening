# JD Landscaping & Gardening — website

A one-page draft site built with plain HTML, Tailwind CSS v3 compiled into one stylesheet, and a small vanilla JavaScript file. It uses no frameworks and loads nothing from a CDN.

```
index.html            the site: hero, services explorer, "Back to natural" job, before and after, recent work, fencing, about, reviews, contact
thanks.html           shown after the quote form is sent
404.html              page not found
assets/css/styles.css compiled Tailwind (committed; rebuild with npm run build)
assets/js/main.js     menu, header, hero entrance, reveals, services tabs, job ring, before/after, photo strip + lightbox, form checks
assets/fonts/         self-hosted Lexend + Source Serif 4 (woff2) with their OFL licences
images/brand/         logo cut out of its black background (PNG + WebP)
images/work/          job photos, each as name.webp (~1600px) + name-sm.webp (~800px)
images/               favicons, og-image.jpg (share card), site.webmanifest
src/input.css         Tailwind source and all custom styles
tailwind.config.js    brand colours (named by role, with where each was sampled) and fonts
_fb-pack/             the Facebook source pack (not published: GitHub Pages skips folders starting with _)
_shots/               desktop + mobile screenshots for the team
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#17201c` | text, dark bands, nav pill (logo black, tinted green) |
| mint | `#a8f4d6` | **action colour**: Call and quote buttons (with ink text), accents on dark (logo leaves) |
| leaf | `#2b6a55` | links and small accents on light grounds (logo leaf, darkened for contrast) |
| mist | `#cce3d6` | fencing band (banner mist) |
| paper | `#f2f0ea` | main background (porcelain slab in the hero photo, lifted) |
| slab | `#c7c5b9` | hairlines and frames (porcelain slab) |
| sage | `#55665e` | muted text (banner deep green) |
| stone | `#969696` | dashed placeholder outlines (logo mountain grey) |

Fonts: **Lexend** (headings; geometric, close to the logo's LANDSCAPING lettering) and **Source Serif 4** (body), both OFL, from @fontsource. The logo was **not redrawn**: the 2048px original is sharp, so it was cut out of its black background and used as is.

## Editing

- **Text:** edit `index.html` (thanks and 404 have their own files).
- **Colours:** change `tailwind.config.js`, then `npm install && npm run build`.
- **Add a work photo:** save `name.webp` (~1600px wide) and `name-sm.webp` (~800px) in `images/work/`, then copy one `<figure>` inside `#strip` in `index.html` and change the file names, alt text and caption. The lightbox picks it up automatically.
- **Before and after:** each pair is `images/work/<name>-before.webp` and `<name>-after.webp` (plus `-sm` versions). Add a `.ba-pick` button in `#ba-picks` with `data-img="<name>"` and the two alt texts.
- **Services:** each tab in `#svc-tabs` has a matching `.svc-panel`; edit the list items inside it.
- **Hours:** none were in the Facebook pack, so there is no hours block. Add one if Josh gives them.

## Going live — checklist

- [ ] Replace the two placeholder review cards with real reviews, or remove them (only one written review was in the pack)
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap, `_next`
- [ ] Switch the form from the team's email to the client's (`jdlandscapegardens@gmail.com`?) and activate FormSubmit
- [ ] Confirm phone (07781 117486, read from the Facebook banner) and email; get Josh to sign off the services wording
- [ ] Assumptions to check: the business works across Guernsey (the pack doesn't name an area); the "Back to natural" photos (mid-job and finished) are the same garden; the image captions; the "25-year guarantee" wording is the Jacksons timber guarantee from their fencing graphic; the banner shows a City & Guilds logo, but which qualification wasn't stated, so it was left out
- [ ] Left out of the pack: follower and review counts, the fencing advert graphic (text-on-image), and the shed-interior photo
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
