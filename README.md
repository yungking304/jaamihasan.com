# jaamihasan.com

**Live:** [jaamihasan.com](https://jaamihasan.com)

Personal site and portfolio for Jaami Hasan — QA & HACCP supervisor turned builder. The site is the front door to everything I ship: a native iOS game, a trading school, a web agency, and the command-center dashboard that runs them.

It's also a deliberate engineering exercise: a multi-page, Apple-style site with a playable game embedded in the homepage, built with **zero frameworks, zero build step, and zero dependencies**.

## What's here

| Page | What it does |
|---|---|
| `index.html` | Home — hero, résumé timeline, project grid, "Now" section, and a **playable browser build of The Phantom Grid** |
| `game.html` | Standalone web port of The Phantom Grid (15 levels, enemy AI, per-level leaderboards) in ~1,200 lines of vanilla JS + Canvas |
| `hq-tour.html` | Interactive, click-anything walkthrough of **Business HQ**, my Cloudflare-Workers dashboard — a working replica with mocked data |
| `career.html` | Experience, certifications, and selected QA/automation work |
| `development.html` | Apps & software |
| `music.html` | King J beats |
| `visuals.html` | Photo & video gallery: every still and clip shows the body, lens and exposure behind it, plus embedded YouTube work |
| `tap/` | Short link for the NFC networking card → `jaamihasan.com/tap` |
| `hq-privacy.html` · `hq-terms.html` · `privacy.html` | Policy pages required for App Store / API integrations |

## The projects it links to

| Project | Stack | Status |
|---|---|---|
| **The Phantom Grid** — native iOS arcade game | Swift, SpriteKit | [Live on the App Store](https://apps.apple.com/app/the-phantom-grid/id6785081612) · [web port source](https://github.com/yungking304/phantom-grid-web) |
| **Business HQ** — one dashboard running four businesses (lead gen, auto-posting, shop, crypto paper-trading) | Cloudflare Workers, D1, Gmail API, AI-assisted review | [demo](https://jaamihasan.com/hq-tour.html) · [architecture](https://github.com/yungking304/business-hq-showcase) |
| **The Candle** — beginner futures-trading school | Cloudflare Workers + D1, Stripe, Resend, video pipeline | [thecandle.io](https://thecandle.io) · [how it's built](https://github.com/yungking304/the-candle-showcase) |
| **Cerulane** — websites for local businesses, with an automated prospecting engine | Cloudflare, PayPal Invoicing | [cerulane.com](https://cerulane.com) |

## Design & engineering choices

- **No framework, no bundler.** Three CSS files, three JS files, static HTML. Every page loads in a single request and can be edited in any text editor — the site will still work in ten years.
- **Game in the page.** The homepage game is the real Phantom Grid ruleset ported to Canvas, not a video. Grid movement, dig-a-hole mechanics, enemy pathing and level-clear logic all run client-side.
- **Apple-style system.** Shared design tokens for type, spacing and color across every page; honors `prefers-reduced-motion`.
- **Deploy = `git push`.** GitHub Pages on `main`, custom domain via `CNAME`, HTTPS enforced. Live in about 60 seconds.

## Run locally

No install. Clone and open `index.html`, or:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Adding to Visuals (photos, video, YouTube)

Everything on `visuals.html` is built from two lists at the top of `assets/js/visuals.js`.

**YouTube:** add a line to `YOUTUBE`. The YouTube section and tab appear on their own once the list has an entry.
```js
{ url: 'https://youtu.be/VIDEO_ID', title: 'Title', role: 'Shot & edited', body: 'Sony a7 III', lens: 'Tamron 28-75mm F2.8 Di III', note: 'One line on the shoot.' },
```

**Photos and clips:** run the helper on the original file. It reads the camera specs, writes web-sized copies into `assets/visuals/`, and prints an entry to paste into `MEDIA`:
```bash
python3 tools/add_media.py "/Volumes/Crucial X6/Portfolio/DSC01234.JPG" --title "Shot name"
python3 tools/add_media.py "/Volumes/Crucial X6/Portfolio/C0300.MP4" --title "Clip name" --start 12
python3 tools/add_media.py "/Volumes/Crucial X6/Portfolio/C0301.MP4" --slowmo   # 60/120fps -> 23.976p
```
Add a `note` describing the shot. Sony video files don't record the lens, so add `lens` by hand. Keep each video under 100 MB (GitHub's limit); the helper's 1080p encode keeps a 2-minute clip near 45 MB.

**Flat vs graded sliders:** pick the best few seconds of a flat-profile clip and run
```bash
python3 tools/make_grade_pair.py "/Volumes/Crucial X6/Portfolio/New Clips/C0338.MP4" --start 27 --end 36 \
  --lut "/Volumes/Crucial X6/YCImaging - LUT Packs/YCImaging - Tribe LUT/Tribe_SLog2.cube" [--lift 0.6]
```
then add an entry to `GRADES` in `assets/js/visuals.js`. Output is silent; 50p+ footage becomes 23.976p slow motion.
The LUT stays on the drive. It's a paid pack, so don't commit it.

## Layout

```
.
├── index.html            # home + embedded game
├── game.html             # standalone game
├── hq-tour.html          # Business HQ interactive demo
├── career.html · about.html · development.html · music.html · visuals.html
├── assets/
│   ├── css/  home.css · inner.css · hq-tour.css · visuals.css
│   ├── js/   home.js  · inner.js  · hq-tour.js · visuals.js
│   ├── img/
│   └── visuals/          # web copies of photos and clips for visuals.html
├── tools/add_media.py    # reads camera specs, makes web copies for visuals.html
├── tap/                  # /tap short link
└── CNAME                 # custom domain for GitHub Pages
```

---

**Jaami Hasan** · [LinkedIn](https://www.linkedin.com/in/jaamihasan) · [GitHub](https://github.com/yungking304) · Bryan / College Station, TX
