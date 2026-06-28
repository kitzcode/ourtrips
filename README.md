# Our Trips — family trip planner (PWA)

A self-contained trip planner: home screen with upcoming/past trips, per-trip visual day schedules (Now/Next, check-offs, edit), live weather, and sensory-aware rainy-day swaps. Saves on-device, works offline, installable to a phone home screen.

## Files
- `index.html` — markup + styles
- `app.js` — the app logic (kept external so the deploy can ship a strict Content-Security-Policy)
- `manifest.json` — PWA manifest (name, icons, theme)
- `sw.js` — service worker (offline caching; never caches the weather API)
- `icon-192.png`, `icon-512.png` — home-screen icons
- `vercel.json` — Vercel config + security headers

## Deploy with Claude Code (recommended)

Open Claude Code in this folder and paste:

> Initialize a git repo here, commit all files, create a new public GitHub repo called `ourtrips` under my account (kitzcode), push to it, then deploy to Vercel and give me the live URL. It's a static site — no build step.

Then on your phone, open the Vercel URL → Share → **Add to Home Screen**. It installs with its own icon, persistent storage, and offline support.

## Deploy manually

**Vercel:** drag this folder onto vercel.com/new, or `vercel` from the CLI. No build command; it's static.

**GitHub Pages:** push to a repo, Settings → Pages → deploy from branch root. URL will be `https://kitzcode.github.io/ourtrips/`.

## Adding trips
Plan a trip with Claude (the family-trip-planner skill), get the trip JSON, and paste it into the app's **Import** button. Or use **New trip** to start one by hand and add activities with Edit.
