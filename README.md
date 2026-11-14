# Tune Music & Art Centre website

Static one-page site: `index.html` (inline CSS and JS), `vercel.json`, and an `images/` folder.

## Before you launch (checklist)
1. **WhatsApp number**: `WHATSAPP_NUMBER` is set to the phone number on your current site (601139348200). Confirm it has WhatsApp; if not, change it (digits only, with country code).
2. **Live Google reviews**: in Trustindex, open your widget > "Get code" and copy only the address inside `src='...'`. Paste it into `TRUSTINDEX_SCRIPT_SRC` in `index.html`. Reviews then update automatically. Also set `GOOGLE_REVIEWS_URL` to your Google Business Profile review link.
3. **Fallback review cards**: the five cards shown until the widget loads are drafted from the themes in your reviews. Replace each with the verbatim text of that parent's Google review (search for `TODO before launch`).
4. **Logo**: save your logo as `images/logo.svg` (or `logo.png` / `logo.webp`), about 46px tall. It replaces the dashed placeholder in the top banner automatically.
5. **Photos**: add images to `images/` using the names in `images/README.txt`.
6. **Details to confirm**: opening hours, daycare hours and fees, and which music exam boards you offer (your current site doesn't list them, so the FAQ stays general). Piano and exam prep come from your brief; your current Services page lists guitar, ukulele and drums.

## Edit in VS Code
Open the folder, install the "Live Server" extension, right-click `index.html`, then "Open with Live Server".

## Deploy to Vercel
Option A (CLI):
```
npm i -g vercel
cd tune-music-art
vercel          # preview
vercel --prod   # production
```
Option B (GitHub): push this folder to a repo, then import it at vercel.com/new. Framework preset: "Other". No build command, no output directory.

Then add `tunemusicart.com` under Project > Settings > Domains and update your DNS as Vercel instructs.

## Content source
Address, phone, email, social links, service descriptions, workshops and the "Snapshots of happy hearts" gallery wording come from tunemusicart.com. The existing site has about 36 photos (rooms, stage area, artwork, group photos): download the best ones from your WordPress media library and save them under the names in `images/README.txt`.
