# TextLens — Image Text Extractor

Extract text and tables from any image, completely **free** with no API costs.  
All OCR runs in the browser using [Tesseract.js](https://tesseract.projectnaptha.com/).

---

## Features
- Upload PNG, JPG, WEBP, BMP, TIFF, GIF
- Full extracted text (copyable)
- Auto-detected table view (copy as CSV)
- Line-by-line view with per-line copy
- Word / character / line / paragraph stats
- Confidence score
- 100% in-browser — nothing is sent to any server

---

## Run locally

```bash
npm install
npm start
```
Open http://localhost:3000

---

## Deploy to Render (free)

1. Push this folder to a GitHub repository
2. Go to https://render.com and sign in
3. Click **New → Web Service**
4. Connect your GitHub repo
5. Render auto-detects `render.yaml` — just click **Deploy**
6. Your app will be live at `https://your-app-name.onrender.com`

> **Free tier note**: Render free web services spin down after 15 min of inactivity and take ~30s to wake on the next request. Upgrade to a paid plan to avoid this.

---

## Tech stack
- **Frontend**: Vanilla HTML/CSS/JS, DM Serif Display + Outfit + DM Mono fonts
- **OCR engine**: Tesseract.js v5 (WebAssembly, runs in browser)
- **Server**: Express.js (only serves static files)
- **Cost**: $0
