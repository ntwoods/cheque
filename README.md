# Frontend (React + Vite)

## Prerequisites
- Node.js 18+
- Deployed Apps Script Web App URL

## Setup
1) Install dependencies:
   - `npm install`
2) Create `.env` in this folder with:
   - `VITE_API_BASE` = your Apps Script Web App URL
   - `VITE_GOOGLE_CLIENT_ID=360849757137-agopfs0m8rgmcj541ucpg22btep5olt3.apps.googleusercontent.com`
3) Run locally:
   - `npm run dev`

## Build
- `npm run build`

## GitHub Pages
- This project uses `HashRouter`, so GitHub Pages works without special 404 handling.
- Build and deploy the `dist` folder to your GitHub Pages branch.
- Ensure `VITE_API_BASE` points to your Apps Script Web App URL.

## Notes
- Google Identity Services script is loaded in `index.html`.
- OCR is performed client-side via `tesseract.js`.
