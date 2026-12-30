# KJF Creative — portfolio site (static HTML)

The source for kjfcreative.com: plain HTML, CSS and JS with no build step. Open `index.html` in any browser to preview it. It's hosted on GitHub Pages: every push to `main` republishes the site within a minute or two (see **Hosting** below).

Because the repo is public, everything in it can be read, including this README and its list of open editor notes. Don't commit anything you wouldn't want seen (original client files, private notes).

## Folder structure

```
(repo root)/
├── index.html                  Home: intro, selected work, about, contact
├── projects/
│   ├── mapping-applieds-footprint.html
│   ├── esg-report-2024.html
│   ├── annual-reports.html
│   ├── sales-books.html
│   ├── palletizing-flyer.html
│   └── product-catalog.html
├── css/style.css               All styles (tokens, grid, figures, lightbox, print)
├── js/main.js                  Header, light/dark toggle, editor-notes toggle, lightbox, scroll reveal
└── images/
    ├── maps/  esg-2024/  annual-reports/  sales-books/  palletizing-flyer/  catalog/
    └── <name>.jpg (2000px wide) and <name>-sm.jpg (1000px wide) for every image
```

Paths are relative: pages in `projects/` reach shared files with `../css/`, `../js/` and `../images/`. The repo root is the site root, so the host publishes the folder as-is.

## Light and dark mode

The site opens in **dark mode**. The **Light / Dark** link at the end of the main menu switches it, and the choice is remembered in that browser (`kjf-theme` in localStorage). A small script in each page's `<head>` applies the saved theme before the page draws, so there's no flash. Colors live as variables at the top of `css/style.css`: the light set in `:root`, the dark set right below it. In dark mode the mockup images are dimmed very slightly (`--img-dim`) and come to full brightness on hover. Printing always uses the light colors.

## Editor notes (yellow highlights)

Every `[CONFIRM]` item from the case study drafts appears as a yellow "Confirm:" note in the page. Notes are **hidden by default**, so visitors to the live site see the clean version. Use **Show editor notes** in the footer to see them; the choice is remembered in that browser. Before going live, answer each note and delete its `<span class="confirm">…</span>`, or delete the banner `<div class="draft-banner">` once there are none left. A "What I solved" section that holds only a note disappears when notes are hidden.

Open notes in this build:

**index.html**
- since 2011 / for X years
- the company's first?
- what EasyCatalog connects to, e.g. a PIM, ERP export or spreadsheet
- you'd stand behind that sentence with an example in an interview
- add your email address and point this link to mailto:
- add URL
- add file

**projects/annual-reports.html**
- every year since 2011, or which years
- which years
- does the 10-K section come typeset from a financial printer, or do you set it?
- photography: stock, a hired photographer, or Applied's library; did you direct any shoots?
- copy came from investor relations and corporate communications
- the “Celebrating 100 Years” mark was yours, or came from corporate communications
- what decision this spread shows
- what stays the same from year to year (grid, type, chart style, the financial highlights page) and what you rebuild each time
- theme name (“Building on Our Strengths”?), and whether you have files or a printed copy to photograph
- pick one year and the hardest moment: a late letter, a theme change, a printer problem, a photo that fell through. One real incident belongs here.

**projects/esg-report-2024.html**
- exact page count; printed or PDF only
- who wrote the content (investor relations, HR, legal, an outside ESG consultant?), who supplied the data, and how many review rounds legal ran
- board headshots are supplied photography, or tell me what you did to them
- that is why it's landscape
- the tabs are live links in the PDF
- is this from the ESG report or another piece?
- a specific change legal or HR asked for late, and how you absorbed it without reflowing the section

**projects/mapping-applieds-footprint.html**
- how many years you've maintained it, and roughly how many versions exist
- which tool places the points, which finishes the art
- location data came from which team, such as real estate, operations or corporate development, and in what form
- what happens to this file when a location opens or closes, and how often
- what this version was made for
- what this map was made for
- these were acquisitions, shown against existing distribution centers
- a specific example, such as the year a batch of acquisitions doubled the legend, and what you changed in the system to handle it

**projects/palletizing-flyer.html**
- renderings came from the vendor or Advanced Control Solutions; which system diagrams and icons are yours?
- robot brand is Universal Robots

**projects/product-catalog.html**
- which parts you designed from scratch, inherited or maintained; how many editions
- exact page count for this edition
- where the product data came from (ERP export, PIM, spreadsheet) and who kept it current
- who wrote the front section and supplied product photos and brand logos; did a printer or anyone else work on the files
- is there a back-of-book index by part number or brand, and did you design it
- why that table is organized by tank size with Item No. moved right, and whether that was your call or came from the product data
- one more spread that broke the normal layout, and how you solved it
- what it placed automatically (tables, prices, symbols, photos?) and what you still set by hand on each page
- a production result you can stand behind, like how long a full update took or how many editions you have produced
- you designed this spread, and who supplied the history

**projects/sales-books.html**
- who wrote the copy, who requested each book, and print quantities if known
- photography and the supplier logo wall are supplied art
- the module approach is real: InDesign snippets, libraries or linked files reused across books
- you designed the business-model diagram and the industry donut
- what got cut or fought over? Who wanted the government contract page, and was the logo wall your idea or a requirement?

Also still missing: your email, LinkedIn URL and résumé PDF (contact section), the 2023 annual report cover, anything from 2011, and the industrial catalog spreads (shown on the home page as "Case study in progress").

## Images

All images come from your uploaded mockups, renamed and resized (about 40 MB of originals down to about 7 MB). Four are detail crops made for the pages:

| File | What it shows |
|---|---|
| maps/map-network-full-crop | Full network map, cropped to the continent and insets |
| esg-2024/esg-p40-board-charts-crop | Board Composition charts, headshots cropped out |
| annual-reports/ar2023-centennial-band-crop | 1923 vs 2023 comparison band |
| sales-books/fy25-distribution-centers-crop | Six distribution center service-area maps |

`maps/map-network-full` and `esg-2024/esg-p40-board-composition` are the uncropped versions, kept for reference but not used on the pages. `Applied_Mapping_AIT Locations_002 2.jpg` is not a duplicate: it is the pump subsidiaries map (`maps/map-pump-subsidiaries`). Upload `9987b434` was an exact duplicate of the 2024 AR cover and was skipped.

## Fonts

Everything is set in Inter (sans-serif), loaded from Google Fonts. Offline, the pages fall back to Helvetica/Arial. To change it, edit the `<link>` in each page head and `--sans` at the top of `css/style.css`.

## Hosting (GitHub Pages)

One-time setup, done in the repo on github.com:

1. **Settings → General → Danger Zone → Change visibility → Public.** (GitHub Pages on a free account needs a public repo.)
2. **Settings → Pages → Build and deployment:** Source **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
3. After a minute the site is live at **https://lazycarpenter.github.io/kjfcreative/**. All links in the site are relative, so it works under that `/kjfcreative/` subpath and later at the domain root.

The empty `.nojekyll` file tells GitHub to publish the files as they are, without running them through Jekyll. Leave it in place.

### Pointing kjfcreative.com at it (later)

kjfcreative.com currently points at Cargo. Switching DNS moves visitors to this site, so do it once the editor notes are answered. Don't cancel Cargo until the new site loads on your domain with HTTPS.

1. **Settings → Pages → Custom domain:** enter `www.kjfcreative.com` and save. GitHub adds a `CNAME` file to the repo; keep it.
2. At your domain registrar's DNS settings:
   - `CNAME` record: `www` → `lazycarpenter.github.io`
   - `A` records for the bare domain (`@`): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Remove the old records that point to Cargo.
3. Back in **Settings → Pages**, wait for the DNS check to pass, then tick **Enforce HTTPS**.
4. Optional but recommended: **Settings (your account) → Pages → Add a domain** to verify kjfcreative.com, which stops anyone else claiming it on GitHub.

Check GitHub's current instructions if a screen looks different: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Netlify and Cloudflare Pages remain alternatives if you ever want the repo private again: both deploy private repos for free, with no build command and the repo root as the publish folder.

## Making changes

- Edit files here (in Claude, on github.com, or in a local clone) and commit to `main`. GitHub Pages republishes within a minute or two; the **Actions** tab shows each deploy.
- For bigger changes, work on a branch and open a pull request, and preview it by opening `index.html` locally before merging.
- New images: add a 2000px `name.jpg` and a 1000px `name-sm.jpg` in the project's folder under `images/`, matching the existing pairs.

## Moving to Cargo (if you go that way instead)

- Each project page maps to one Cargo page: title, opening paragraph, the Role/Tools/Context list, then images with captions in order.
- Upload the 2000px images (not the `-sm` files); Cargo makes its own sizes.
- Captions are written to stand alone, so they can go straight into Cargo's image captions.
- Layout cues: "wide" images sit inset from the margins, "detail" crops sit narrower on white, pairs sit side by side.
