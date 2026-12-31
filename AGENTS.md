# AGENTS.md — AnimeKatha Autonomous Rules

Permanent operating manual for all AI agents and automated workflows maintaining **AnimeKatha** (*"Har Anime Ki Kahani, Sahi Sequence Aur Guides"*).

---

## 1. Brand Identity & Design System
- **Site Name:** `AnimeKatha`
- **Tagline:** `Har Anime Ki Kahani, Sahi Sequence Aur Guides`
- **Audience:** Indian anime fans searching in English & Hinglish (Roman Hindi + English).
- **Theme:** Deep obsidian-dark anime aesthetic (`#08080e` canvas, `#10101a` surfaces), crisp sharp geometry, neon crimson (`#ff2e55`) and purple (`#a855f7`) accents.
- **Typography:** `Space Grotesk` / `Outfit` for sharp display headings, `Plus Jakarta Sans` for body copy, `JetBrains Mono` for episode ranges, tags, and dates.
- **Performance:** Zero-bloat, mobile-first Vanilla HTML/CSS/JS. No heavy frameworks, no render-blocking bloat, fast Core Web Vitals.
- **Logo & Favicon:** Always use the custom SVG logo at `assets/logo.svg` (minimal katana blade + spark emblem with bold `AnimeKatha` lettering) in the site header and `<link rel="icon" type="image/svg+xml" href="...">`.

---

## 2. Auto-Research & Daily Posting Workflow
Whenever asked to run the **daily post workflow**:
1. **Check Existing Posts:** List all HTML files inside `posts/` and review `daily_notify.md` first. **NEVER duplicate** an already-published anime topic or slug.
2. **Research Trending Indian Anime Searches:** Focus on high-intent topics Indian fans actively search for:
   - Watch orders (seasons, movies, OVAs/OADs, chronological vs release order)
   - Filler lists (canon vs skip episodes)
   - Character power explanations & domain/ability breakdowns
   - Season updates, theatrical release dates, & official streaming availability in India (Crunchyroll, Netflix, Prime Video, Muse Asia, Ani-One)
   - Episode breakdowns & ending explanations
3. **Verify Facts:** Always cross-check episode counts, arc names, OVA titles, and movie status before publishing. Never invent unverified release dates.
4. **Writing Style:** Natural, engaging, spoiler-light Hinglish (easy to skim with bold highlights, bullet points, and clear step-by-step lists).
5. **Slug Convention:** Lowercase kebab-case inside `posts/`, e.g., `posts/<anime-slug>-watch-order.html`.
6. **Homepage Linking:** Immediately add a matching post card in `index.html` inside `#posts-grid` with the right `data-category` (`watch-orders`, `power-guides`, `news`, or `merch`), `data-title`, and `data-keywords` attributes so live search and category filters pick it up automatically.

---

## 3. Mandatory Auto-Media Rule
Every single blog post inside `posts/` **MUST** automatically include:
1. **Responsive Hero Banner:**
   - A clean, copyright-free anime/cyberpunk aesthetic image URL (e.g. verified `images.unsplash.com` free photo — **never** `plus.unsplash.com` or watermarked stock).
   - Paired with an automatic **CSS gradient + inline SVG fallback** inside the `.hero-banner` wrapper, triggered via `onerror="this.parentElement.classList.add('img-failed'); this.remove();"` so broken links never leave empty boxes.
   - Always include meaningful `alt` text and `loading="eager" fetchpriority="high"` on the post hero image (`loading="lazy"` on index thumbnails).
2. **Responsive 16:9 YouTube `<iframe>` Embed:**
   - Embed an **official trailer, teaser, or verified related video** using `https://www.youtube.com/embed/<VIDEO_ID>` (or `youtube-nocookie.com/embed/<VIDEO_ID>`) inside `.video-embed`.
   - Include `title`, `allow`, `allowfullscreen`, and `loading="lazy"`.
   - Add a brief caption below naming the official channel/trailer.

---

## 4. Mandatory SEO & Monetization Checklist
Every blog post MUST include all of the following:
- [ ] Unique `<title>` (55–65 chars) with primary keyword + `| AnimeKatha`
- [ ] Compelling `<meta name="description">` (140–160 chars)
- [ ] OpenGraph tags (`og:title`, `og:description`, `og:type`, `og:image`, `og:site_name`) & Twitter Card tags
- [ ] Proper heading hierarchy: **exactly one `<h1>`**, structured `<h2>` and `<h3>` sections
- [ ] JSON-LD structured data (`Article` and `FAQPage` schemas)
- [ ] **Quick Summary Table** wrapped in `.summary-table-wrap` for horizontal mobile scrolling
- [ ] **FAQ Section** using accessible `<details>/<summary>` accordions (4–6 real fan questions)
- [ ] **AdSense Placeholder Slots** (`.ad-slot` — clearly marked, non-intrusive spacing: leaderboard, in-article, and post-end)
- [ ] **Reusable Affiliate Merch Box with Product Photos** (`.merch-box`) featuring **3 anime-specific picks: T-Shirt, Anime Figure, and Wall Poster** — each MUST include:
  - A crisp product-style photo/visual thumbnail inside `.merch-thumb` (stored under `assets/merch/` or verified copyright-free aesthetic image — never watermarked stock or infringing retailer photos) with `.merch-type-badge` (`T-Shirt` / `Figure` / `Poster`)
  - Curated **Amazon India & Flipkart** links with **`rel="nofollow sponsored noopener"`**, `target="_blank"`, and click-tracking attributes **`data-merch-item="<slug>"`** + **`data-store="amazon|flipkart"`** so `script.js` (`AFFILIATE_CONFIG`) automatically appends affiliate IDs and fires GA4 `affiliate_click` events (see `TRACKING_GUIDE.md`)
- [ ] Consistent header (with `../assets/logo.svg`) and footer linking `about.html`, `contact.html`, `privacy-policy.html`, and `disclaimer.html`

---

## 5. Legal, AdSense & Safety Compliance
- Never host, link, or promote pirated anime streaming sites or torrent indexes. Point fans only to official legal platforms.
- Maintain clear anime **Fair-Use** notice and **Affiliate Disclosure** on `disclaimer.html` and near affiliate boxes.
- Keep `privacy-policy.html` AdSense-compliant (cookie notice, DART cookie, third-party advertising disclosures).
- Keep the subtle cookie notice banner enabled in `script.js`.

---

## 6. Daily Notification Protocol
After publishing any post or running a daily workflow:
1. Append a new structured entry to `daily_notify.md` containing:
   - Publish Date (`YYYY-MM-DD`)
   - Post Title & File Path / Live Link
   - Category & Target Keywords
   - Media Added (Hero banner image URL + SVG fallback status, YouTube Trailer Embed URL)
   - SEO & Monetization Verification Status
2. End your final response with a short, clean **"Daily Publish Notification"** summary card so the site owner can review everything in 10 seconds.

---

## 7. File Structure Reference
```text
/
├── AGENTS.md                        # Permanent autonomous rules (this file)
├── index.html                       # Homepage (hero, search, filters, post grid)
├── style.css                        # Zero-bloat mobile-first dark anime stylesheet
├── script.js                        # Search, filters, mobile nav, cookie banner, helpers
├── about.html                       # About AnimeKatha
├── contact.html                     # Contact form & editorial inquiry page
├── privacy-policy.html              # AdSense-ready privacy & cookie policy
├── disclaimer.html                  # Fair-use, copyright & affiliate disclosure
├── daily_notify.md                  # Daily publish log & notification history
├── assets/
│   └── logo.svg                     # Custom katana/spark SVG logo & favicon
├── posts/
│   └── attack-on-titan-watch-order.html
└── .github/
    └── workflows/
        └── daily-post.yml           # Scheduled daily GitHub Actions workflow
```
