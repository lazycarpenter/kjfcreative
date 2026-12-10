# KJF Creative — portfolio site (static HTML)

The source for kjfcreative.com: plain HTML, CSS and JS with no build step. Open `index.html` in any browser to preview it. Every push to `main` can publish the site automatically once a host is connected (see **Hosting** below).

This repository is private, and it can stay that way: Netlify and Cloudflare Pages both deploy from private GitHub repos on their free plans. Only the published site is public.

## Folder structure

```
(repo root)/
├── index.html                  Home: intro, selected work, about, contact
├── projects/
│   ├── mapping-applieds-footprint.html
│   ├── esg-report-2024.html
│   ├── annual-reports.html
│   ├── sales-books.html
│   └── palletizing-flyer.html
├── css/style.css               All styles (tokens, grid, figures, lightbox, print)
├── js/main.js                  Header, editor-notes toggle, lightbox, scroll reveal
└── images/
    ├── maps/  esg-2024/  annual-reports/  sales-books/  palletizing-flyer/
    └── <name>.jpg (2000px wide) and <name>-sm.jpg (1000px wide) for every image
```

Paths are relative: pages in `projects/` reach shared files with `../css/`, `../js/` and `../images/`. The repo root is the site root, so the host publishes the folder as-is.

## Editor notes (yellow highlights)

Every `[CONFIRM]` item from the case study drafts appears as a yellow "Confirm:" note in the page. Use **Hide editor notes** (banner or footer) to preview the clean version; the choice is remembered. Before going live, answer each note and delete its `<span class="confirm">…</span>`, or delete the banner `<div class="draft-banner">` once there are none left. A "What I solved" section that holds only a note disappears when notes are hidden.

Open notes in this build:

**index.html**
- since 2011 / for X years
- first?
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

Newsreader (headings, serif) and Inter (text) load from Google Fonts. Offline, the pages fall back to Georgia and Helvetica/Arial. To change them, edit the `<link>` in each page head and `--serif` / `--sans` at the top of `css/style.css`.

## Hosting

Pick one host. Both are free for a site this size, deploy from this private repo, and give you HTTPS on your own domain. Netlify has the simpler setup screens; Cloudflare Pages is the better choice if your domain's DNS is already at Cloudflare.

### Option A: Netlify

1. Sign up at [app.netlify.com](https://app.netlify.com) with your GitHub account.
2. **Add new site → Import an existing project → GitHub**, and allow Netlify to see `lazycarpenter/kjfcreative` (you can grant just this one repo).
3. Settings: branch `main`, build command empty, publish directory empty (or `.`). Deploy.
4. You get a preview address like `something.netlify.app`. Check it before touching the domain.
5. **Domain management → Add a domain → kjfcreative.com.** Netlify then shows the DNS records to add. Either point your registrar's nameservers to Netlify DNS (easiest), or keep your registrar and add the records it lists: an `A` record for `kjfcreative.com` and a `CNAME` for `www` pointing to your `*.netlify.app` address.
6. HTTPS turns on by itself once DNS resolves (minutes to a few hours).

### Option B: Cloudflare Pages

1. Sign up at [dash.cloudflare.com](https://dash.cloudflare.com).
2. **Workers & Pages → Create application → Pages → Connect to Git** (the menu wording shifts now and then; you want the Pages option that imports a Git repository), and authorize GitHub for `lazycarpenter/kjfcreative`.
3. Settings: production branch `main`, framework preset **None**, build command empty, build output directory `/`. Save and deploy.
4. You get a preview address like `kjfcreative.pages.dev`. Check it first.
5. **Custom domains → Set up a custom domain → kjfcreative.com** (and `www.kjfcreative.com`). If the domain's DNS is on Cloudflare, it adds the records for you; otherwise it lists the `CNAME` to add at your registrar, or offers to move the domain's DNS to Cloudflare.

### Before you switch the domain

kjfcreative.com currently points at Cargo. Changing DNS moves visitors to this site, so wait until the yellow editor notes are resolved, or at least hidden. Until then, share the `netlify.app` / `pages.dev` preview address. Don't cancel Cargo until the new site loads on your domain with HTTPS.

## Making changes

- Edit files here (in Claude, on github.com, or in a local clone) and commit to `main`. The host republishes within a minute or two.
- For bigger changes, work on a branch and open a pull request. Both hosts build a preview link for each pull request, so you can check it before merging.
- New images: add a 2000px `name.jpg` and a 1000px `name-sm.jpg` in the project's folder under `images/`, matching the existing pairs.

## Moving to Cargo (if you go that way instead)

- Each project page maps to one Cargo page: title, opening paragraph, the Role/Tools/Context list, then images with captions in order.
- Upload the 2000px images (not the `-sm` files); Cargo makes its own sizes.
- Captions are written to stand alone, so they can go straight into Cargo's image captions.
- Layout cues: "wide" images sit inset from the margins, "detail" crops sit narrower on white, pairs sit side by side.
