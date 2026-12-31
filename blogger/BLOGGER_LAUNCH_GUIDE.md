# Blogger.com Par AnimeKatha Launch Karne Ka 5-Minute Guide

Blogger.com direct folder upload support nahi karta, isliye humne aapke liye **2 ready-to-upload XML files** bana di hain — aur aapki saari custom photos (`logo.svg`, T-Shirt, Figure, Poster) already fast HTTPS CDN (`https://zoravarsingh31-sys.github.io/animekatha/assets/...`) par live hain!

---

## Files Jo Download / Upload Karni Hain
1. **`blogger/animekatha-theme.xml`** — Complete AnimeKatha Dark Theme (logo, search, category pills, AdSense slots, merch box styles, cookie banner, aur affiliate tracking script built-in).
2. **`blogger/animekatha-import.xml`** — Dono Hinglish blog posts (*Attack on Titan Watch Order* & *Jujutsu Kaisen Domain Expansion*) + 4 pages (*About, Contact, Privacy Policy, Disclaimer*).

Direct GitHub Download Links:
- Theme XML: `https://raw.githubusercontent.com/zoravarsingh31-sys/animekatha/main/blogger/animekatha-theme.xml`
- Import XML: `https://raw.githubusercontent.com/zoravarsingh31-sys/animekatha/main/blogger/animekatha-import.xml`

*(Right-click → Save As `.xml` karein)*

---

## Step 1: Blogger.com Par Blog Banayein
1. **[blogger.com](https://www.blogger.com/)** open karein aur apne Google Account se sign in karein.
2. **New Blog** par click karein:
   - **Title:** `AnimeKatha`
   - **Address (URL):** `animekatha` (agar taken ho toh `animekathain` / `animekatha-guides` try karein → `.blogspot.com`)
   - **Display Name:** `AnimeKatha`

---

## Step 2: AnimeKatha Custom Theme Upload Karein
1. Blogger dashboard ke left menu mein **Theme** par jaayein.
2. **Customize** button ke paas wale chhote **▼ arrow** par click karein → **Restore** select karein.
3. **Upload** dabakar **`animekatha-theme.xml`** upload kar dein.
4. Confirm karein — aapka blog instantly dark obsidian + neon crimson/purple AnimeKatha theme mein switch ho jayega!

---

## Step 3: Posts & Legal Pages Import Karein
1. Left menu → **Settings** → neeche scroll karke **Manage blog** section mein jaayein.
2. **Import content** par click karein → **Import** → **`animekatha-import.xml`** select karein.
3. *"Automatically publish all imported posts and pages"* ON rakhein.
4. Import complete hote hi:
   - **Posts** tab mein dono guides (*Attack on Titan* + *Jujutsu Kaisen*) live aa jayenge (hero banner, 16:9 YouTube trailer, table, FAQs, aur T-Shirt/Figure/Poster photos ke saath!).
   - **Pages** tab mein 4 pages (*About, Contact, Privacy Policy, Disclaimer*) aa jayenge. *(Inka URL check kar lein ki `/p/about.html`, `/p/contact.html`, `/p/privacy-policy.html`, `/p/disclaimer.html` match karta ho.)*

---

## Step 4: Earnings & Affiliate Tracking Chalu Karein (One-Time)
1. **Affiliate IDs (`Amazon IN`, `Flipkart`, `GA4`):**
   - Blogger → **Theme** → **▼** → **Edit HTML**
   - `Ctrl+F` karke `AFFILIATE_CONFIG` dhoondein aur apni IDs paste karke **Save** dabayein:
     ```js
     var AFFILIATE_CONFIG = {
       AMAZON_IN_TAG: 'animekatha-21',
       FLIPKART_AFFID: 'animekath',
       GA4_MEASUREMENT_ID: 'G-XXXXXXXXXX'
     };
     ```
2. **Google AdSense:**
   - Left menu → **Earnings** tab mein jaakar apna blog AdSense se connect karein (10–15 quality posts ke baad apply karna best rehta hai).
3. **SEO Settings:**
   - **Settings → Meta tags → Enable search description** ON karein aur likhein:
     `Har Anime Ki Kahani, Sahi Sequence Aur Guides — Hinglish anime watch orders, power guides, aur merch picks.`
   - **Settings → HTTPS → HTTPS redirect** ON rakhein.
   - **Settings → Crawlers and indexing → Enable custom robots.txt** ON karke daalein:
     ```text
     User-agent: *
     Allow: /
     Sitemap: https://<aapka-blog>.blogspot.com/sitemap.xml
     ```

---

## Step 5: Aage Roz Naye Posts Kaise Daalein?
Jab bhi aap mujhe yahan **"run daily post"** bolenge, main:
1. Naya Hinglish post bana kar GitHub par push karunga
2. Uske HTML snippet + merch photos ko **`blogger/animekatha-import.xml`** mein update kar dunga
3. Aap bas Blogger → *New Post → HTML View* mein paste karke **Publish** daba dena (ya import file upload kar dena) — saare affiliate IDs aur click tracking automatically kaam karenge!
