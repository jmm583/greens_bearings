# 2nd Nature Greens — Modular React Project

A responsive, frontend-only React + TypeScript landing site. Square handles all checkout and payment processing.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Configure Square
Edit `src/config/store.ts` and replace `SQUARE_PRODUCT_URL` with your public Square product or checkout URL. All purchase buttons use this single setting.

## Project structure
```text
src/
├── assets/                 # Product imagery
├── components/             # Shared UI
│   ├── Button.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Layout.tsx
│   ├── ProductImage.tsx
│   └── SectionHeading.tsx
├── config/
│   └── store.ts            # Square URL and product configuration
├── data/
│   └── product.ts          # Product content and feature list
├── pages/
│   ├── HomePage.tsx
│   ├── ProductPage.tsx
│   ├── AboutPage.tsx
│   └── NotFoundPage.tsx
├── styles/
│   └── global.css
├── App.tsx                 # Routes only
└── main.tsx                # React entry point
```

## Notes
- The supplied store screenshot provided the visual palette: bright/dark green, white, black, and kraft tan.
- Product price is set to the $15.00 shown in the screenshot.
- No unverified bearing performance claims are included.
- Product photography is a crop from the screenshot supplied in the conversation. Replace it with an original product photo for best quality.
