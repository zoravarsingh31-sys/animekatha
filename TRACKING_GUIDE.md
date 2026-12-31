# AnimeKatha Affiliate Earning & Tracking Guide (Hinglish)

Yeh guide aapko step-by-step batayega ki **T-Shirt, Anime Figure, aur Poster** links se paise kaise kamayein aur **har click, order, aur ₹ earning** ko kaise track karein.

---

## Step 1: Apna Affiliate Account Banayein (Free)

1. **Amazon Associates India**
   - Site: `https://affiliate-program.amazon.in/`
   - Website URL daalein: `https://zoravarsingh31-sys.github.io/animekatha/` (ya apna custom domain)
   - Approval ke baad aapko ek **Store ID / Tracking Tag** milega (example: `animekatha-21`).
   - *Tip:* Naye account mein pehle 180 din ke andar kam se kam 3 qualifying sales karni hoti hain.

2. **Flipkart Affiliate / Indian Fallback Networks**
   - Direct Flipkart Affiliate (`https://affiliate.flipkart.com/`) kabhi-kabhi new signups pause kar deta hai.
   - Agar Flipkart direct band ho, toh **EarnKaro** (`earnkaro.com`) ya **Cuelinks** (`cuelinks.com`) join karein — wahan se Flipkart, Myntra, Ajio, aur anime merch stores ke tracked affiliate links instantly ban jaate hain.

3. **Google Analytics 4 (Click Tracking ke liye — Free)**
   - Site: `https://analytics.google.com/`
   - Apni site add karein aur **Measurement ID** copy karein (example: `G-AB12CD34EF`).

---

## Step 2: Sirf EK Jagah Apni Tracking ID Paste Karein!

Har blog post manually edit karne ki zaroorat NAHI hai!
Bas **`script.js`** open karein aur top par `AFFILIATE_CONFIG` mein apni IDs paste kar dein:

```js
const AFFILIATE_CONFIG = {
  AMAZON_IN_TAG: 'animekatha-21',      // Apna Amazon India Store Tag
  FLIPKART_AFFID: 'animekath',         // Apna Flipkart Affiliate ID
  GA4_MEASUREMENT_ID: 'G-AB12CD34EF'   // Apna Google Analytics 4 ID
};
```

Commit & push karte hi `script.js`:
- **Saare purane aur naye blog posts** ke har Amazon IN link mein automatically `&tag=animekatha-21` jod dega!
- Har Flipkart link mein automatically `&affid=animekath` jod dega!
- Har T-Shirt / Figure / Poster click par GA4 ko **`affiliate_click`** event bhejega!

> *Direct Specific Product Link Use Karna Ho:* Agar aapko Amazon SiteStripe ya EarnKaro se kisi exact T-shirt ya figure ka short link mila ho (`amzn.to/...` ya `fkrt.to/...`), toh bas us card ke `<a href="...">` URL ko replace kar dein — click tracking fir bhi automatically kaam karega!

---

## Step 3: Earnings Aur Clicks Kaise Track Karein?

| Kya Track Karna Hai | Kahan Dikhega |
|---|---|
| **Kaunse Post par Kaunsa T-Shirt / Figure / Poster click hua** | **Google Analytics 4** → *Reports → Engagement → Events → `affiliate_click`* (`merch_item`, `store_name`, `page_path`) |
| **Amazon Orders, Commission % & Real ₹ Earnings** | **Amazon Associates Dashboard** → *Reports → Earnings / Orders* (clicks → ordered items → shipped revenue) |
| **Flipkart / EarnKaro Clicks & Profit** | **Flipkart Affiliate Portal** ya **EarnKaro "My Earnings"** dashboard |
| **Display Ad Earnings (approval ke baad)** | **Google AdSense Dashboard** → *Reports* (`.ad-slot` placeholders replace karne ke baad) |

---

## Quick Test (Khud Check Karein)
1. Live site par koi bhi **Amazon IN** ya **Flipkart** button click karein.
2. Browser DevTools (`F12`) → **Application → Local Storage** → `animekatha_affiliate_clicks` key dekhein — har click ka count turant save dikhega!
3. **GA4** ID paste karne ke baad *GA4 → Realtime* mein `affiliate_click` live dikhne lagega.
