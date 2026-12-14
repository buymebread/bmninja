# BMninja

Free IB Business Management revision notes (SL and HL), organised by unit and lesson in syllabus order, plus the BM Toolkit.

This is a static website: plain HTML, CSS and JavaScript. It has no server, database, accounts, forms, cookies, tracking or analytics, and it loads nothing from other websites.

## Publish it (pick one)

**Netlify (easiest, free)**
1. Go to app.netlify.com/drop.
2. Drag this whole folder onto the page.

**Cloudflare Pages (free)**

**Vercel (free)**

**GitHub Pages (free)**

## Files

- `index.html`: the page
- `app.js`: navigation, plus Unit 1 and the page layouts
- `u2.js` … `u6.js`: lesson content for Units 2 to 6
- Font files (`.woff2`): Inter and Zilla Slab (SIL Open Font License), hosted locally so visitors' browsers don't contact Google
- `favicon.svg`, `404.html`, `robots.txt`

## Editing content

Each lesson is an object in `js/u2.js` to `js/u6.js` (Unit 1 is in `app.js`): `id`, `t` (title), `hl` (HL only), `expect`, `defs` (key terms), `egs` (examples) and `body`. Edit the text and re-upload the folder.

BMninja is not affiliated with EcoNinja, BioNinja or the International Baccalaureate Organization.
