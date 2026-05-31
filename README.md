# WanderPass — Istanbul

A white-label tourist **transport + attractions + deals** app. Configured for Istanbul, re-skinnable to any city by editing **one file**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build for production

```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build
```

## Deploy (free, ~2 minutes)

Push to GitHub, then import the repo into **Vercel** or **Netlify**. Both auto-detect Vite — no config needed.
- Build command: `npm run build`
- Output directory: `dist`

Or drag the `dist/` folder straight into Netlify Drop.

## Re-deploy for a new city (the white-label model)

Everything that defines a city lives in **`src/config/cityConfig.js`**:
- `name`, `country`, `tagline`, `currency`
- `theme` colours (drives the whole UI)
- `transport` lines
- `attractions`
- `ads` (banner + affiliate partner cards)

To launch e.g. Dubai: copy that file, swap the data, point the import in `src/App.jsx`, rebuild. Nothing else changes.

## Monetisation (already wired in)

| Slot | Partner example | Earns |
|---|---|---|
| Hero banner | Istanbul Tourist Pass | Referral fee |
| Ticket buttons | GetYourGuide | ~8% / ticket |
| Deals tab | Booking.com | 4–8% / booking |
| Deals tab | Welcome Pickups | ~10% / ride |

Replace every `YOUR_ID` / `YOUR_AFFILIATE_ID` placeholder in `cityConfig.js` with your real affiliate IDs to start earning.

## What's next (to go from MVP → product)

1. Connect live transport data (Google Transit / Moovit API) — replaces the hardcoded lines.
2. Real attraction data + photos (Google Places API).
3. Deploy a 2nd city to prove the white-label model to B2B clients.
4. Wrap in Capacitor/React Native for the App Store & Play Store.
# tourapp
