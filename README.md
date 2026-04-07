# CAVE Auto & Truck Repair — Website Prototype

**Client:** CAVE Auto & Truck Repair  
**Location:** 3041 Jim Warren Rd, Spring Hill, TN 37174  
**Phone:** (615) 593-4800  
**Email:** caveinstallation@gmail.com  
**Category:** Auto Repair / NAPA AutoCare Center  

---

## Business Summary

CAVE Auto & Truck Repair is a NAPA AutoCare certified service center in Spring Hill, TN.
They hold a 4.7-star Google rating across 75+ reviews but have zero dedicated web presence
(Facebook page only). This prototype is a lead-generation website designed to capture
high-intent local search traffic and convert it into appointment bookings.

**Target Keywords:** auto repair Spring Hill TN · mechanic Spring Hill · NAPA AutoCare
Spring Hill · alignment tires Spring Hill · truck repair Williamson County TN

---

## Assumptions

- Client is actively accepting new customers *(verify before outreach)*
- Client prefers a quote/call form over a live scheduling widget initially
- NAPA AutoCare affiliation is current
- Instagram/Facebook photos will be provided by client for gallery
- Reviews shown are placeholder drafts — replace with verified Google reviews

---

## Stack

| Tool | Version |
|------|---------|
| Vite | ^5.4 |
| React | ^18.3 |
| Tailwind CSS | ^3.4 |
| lucide-react | ^0.400 |
| Formspree | (form endpoint — free tier) |

---

## Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_GH_USERNAME/spring-hill-cave-auto-website-prototype.git
cd spring-hill-cave-auto-website-prototype

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → Opens at http://localhost:5173
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `VITE_GA_ID` | Google Analytics 4 Measurement ID |

**Form endpoint:** Set directly in `src/components/Contact.jsx`:
```js
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'
```

---

## Deployment

### Vercel (Recommended — 1 click)

```bash
npm install -g vercel
vercel
# Follow prompts — framework auto-detected as Vite
```

Or connect your GitHub repo at **vercel.com/new** → import →
framework = Vite → deploy.

### Netlify

```bash
npm run build
# Drag and drop the /dist folder at app.netlify.com/drop
```

Or connect GitHub at **app.netlify.com** → New site from Git.

Both `vercel.json` and `netlify.toml` are already configured.

---

## Project Structure

```
src/
├── App.jsx               # Root — assembles all sections
├── main.jsx              # React entry point
├── index.css             # Tailwind base + component classes
└── components/
    ├── Navbar.jsx         # Sticky nav, mobile menu, top phone bar
    ├── Hero.jsx           # Full-screen hero, trust bar, CTAs
    ├── Services.jsx       # 8 service cards grid
    ├── About.jsx          # Trust points, hours, service area
    ├── Gallery.jsx        # Photo gallery (placeholders)
    ├── Reviews.jsx        # 6 review cards + aggregate badge
    ├── FAQ.jsx            # 8 FAQ accordion items
    ├── Contact.jsx        # Appointment request form (Formspree)
    └── Footer.jsx         # Links, contact, CTA bar
```

---

## Customization Checklist

Before handing off to the client:

### Required
- [ ] Replace all gallery placeholder cards with real shop photos (6–12 images recommended)
- [ ] Replace placeholder review text with verified Google reviews (copy from Google Maps)
- [ ] Set up Formspree account → get form endpoint → update `FORMSPREE_ENDPOINT` in `Contact.jsx`
- [ ] Replace `<!-- Google Analytics -->` comment in `index.html` with real GA4 tracking code
- [ ] Replace favicon with branded icon (`/public/favicon.svg` — edit or swap)
- [ ] Add real OG image (`/public/og-image.png`) — 1200×630px, shop or logo
- [ ] Verify domain name and update `<link rel="canonical">` in `index.html`
- [ ] Verify NAPA AutoCare profile URL in `Footer.jsx`
- [ ] Embed real Google Maps iframe in `Contact.jsx` map placeholder div

### Optional Enhancements
- [ ] Add Google Maps API key for interactive map
- [ ] Integrate Calendly or Square Appointments for live booking
- [ ] Add before/after gallery section with sliders
- [ ] Add Google Reviews live feed widget (e.g., Elfsight)
- [ ] Set up Google Business Profile link
- [ ] Add SMS opt-in or chat widget (e.g., Tidio)

---

## What Changes After Client Approval

1. Client provides: shop photos, owner name/bio, real review text, Google Maps embed code
2. You configure: Formspree endpoint, Google Analytics ID, domain, OG image
3. Run `npm run build` → deploy to Vercel/Netlify
4. Point client's domain DNS to deployment
5. Submit sitemap to Google Search Console

---

## Contact / Attribution

Prototype built by **Santosh** — svnk123@gmail.com  
Built: April 2026
