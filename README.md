# Palm Court Shortlets — Demo Website

A production-quality demo website for a fictional shortlet apartment business in Abuja, Nigeria.
Built with **React + Vite + Tailwind CSS v4**.

> **This is a demo website.** Replace placeholder content, images, and the WhatsApp number before going live.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens at http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## How to Change the WhatsApp Number

Open **`src/config.js`** and update `WHATSAPP_NUMBER`:

```js
// Digits only, with country code — no +, spaces, or dashes
export const WHATSAPP_NUMBER = "2348012345678";
```

Also update `BUSINESS_PHONE`, `BUSINESS_EMAIL`, and `BUSINESS_LOCATION` in the same file.

---

## How to Edit Apartments, Prices & FAQs

All content lives in **`src/data.js`**:

- **`apartments`** array — edit `pricePerNight`, `maxGuests`, `cautionDeposit`, `amenities`, `houseRules`, `description`, etc.
- **`faqs`** array — add, remove, or edit FAQ items.
- **`landmarks`** array — update nearby places and distances.
- **`pricingNote`** — the pricing disclaimer shown on the Apartments page.

Each apartment object has a `slug` that matches its URL (`/apartments/studio`, `/apartments/penthouse`, etc.). If you add a new apartment, give it a unique `slug`.

---

## How to Replace Placeholder Images

1. Add your licensed `.jpg` (or `.webp`) photos to **`public/images/`**.
2. Name them to match the filenames already referenced in `src/data.js`:
   - `studio-1.jpg`, `studio-2.jpg`, `studio-3.jpg`
   - `one-bed-1.jpg`, `one-bed-2.jpg`, `one-bed-3.jpg`
   - `two-bed-1.jpg`, `two-bed-2.jpg`, `two-bed-3.jpg`
   - `penthouse-1.jpg`, `penthouse-2.jpg`, `penthouse-3.jpg`
3. Recommended size: **1200 × 800 px**, under 300 KB each (use [Squoosh](https://squoosh.app) to compress).
4. Update the `alt` text in `src/data.js` to accurately describe each photo.

If an image fails to load, the site automatically shows a neutral-coloured placeholder — no broken image icons.

---

## How to Add a Real Map

In **`src/pages/Contact.jsx`**, find the comment `{/* Map placeholder */}` and replace the `<div>` block with a Google Maps `<iframe>` embed:

```jsx
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
  width="100%"
  height="380"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Palm Court Shortlets location map"
  className="rounded-2xl"
/>
```

Get the embed URL from Google Maps → Share → Embed a map.

---

## Deploy to Netlify

1. Push the project to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) → **Add new site → Import from Git**.
3. Set:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy**. Done.

For client-side routing to work, add a `public/_redirects` file:

```
/*  /index.html  200
```

---

## Deploy to Vercel

1. Push to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New Project → Import**.
3. Vercel auto-detects Vite. Click **Deploy**. Done.

Vercel handles SPA routing automatically — no extra config needed.

---

## Project Structure

```
src/
├── components/
│   ├── ApartmentCard.jsx   # Card used on listing + home pages
│   ├── ApartmentImage.jsx  # Image with fallback to placeholder
│   ├── BookingForm.jsx     # Enquiry form → WhatsApp redirect
│   ├── FadeIn.jsx          # Scroll-triggered fade-in wrapper
│   ├── Footer.jsx
│   ├── Header.jsx          # Sticky header with mobile hamburger
│   ├── PlaceholderImg.jsx  # Neutral placeholder for missing images
│   └── WhatsAppButton.jsx  # Floating WhatsApp button
├── hooks/
│   └── useFadeIn.js        # IntersectionObserver hook
├── pages/
│   ├── Home.jsx
│   ├── Apartments.jsx
│   ├── ApartmentDetail.jsx # Dynamic route: /apartments/:slug
│   └── Contact.jsx
├── config.js               # ← WhatsApp number & business details
├── data.js                 # ← All apartments, FAQs, landmarks
├── index.css               # Tailwind + Google Fonts + base styles
└── main.jsx
public/
└── images/                 # ← Replace placeholder .jpg files here
```
