# Handover

## What changed

- Built a standalone Underground Kings MMA multi-page Next.js site from MMA content on newtownpi.com
- Wired free-trial/contact forms to `/api/lead` with optional `GHL_WEBHOOK_URL`
- Prepared for a new Vercel project on this repo
- Home hero: removed duplicate logo; vertically centered copy so heading + paragraph fit above the fold

## Why

YouTube demo of an MMA site split out from the broader NPI WordPress property.

## Files touched

- `src/app/**` — pages + lead API route
- `src/components/**` — header, footer, hero, form
- `src/data/content.ts` — MMA copy, coaches, FAQs, schedule
- `public/images/**` — brand/program imagery from source media
- `README.md`, `CHANGELOG.md`, `.env.example`

## Source pages used

- `/` (UGK sections)
- `/mma-adults/`
- `/youth-mma/`
- `/our-trainers/` (MMA coaches only)
- `/start-your-free-trial/`
- `/faqs/`, `/contact-us/`
- `/schedule/` (source was placeholder; rebuilt as UGK program lineup)

## Excluded

- HYROX / CrossFit / performance-only programs
- Private investigation content (none found under newtownpi.com MMA crawl)
- Private staff emails / API keys / live webhook URLs

## Deployed

- Vercel project: `demo-mma-site`
- Production URL: https://demo-mma-site.vercel.app
- GitHub: https://github.com/iamsharjeeel/demo-MMA-site (branch `main`)

## Pending

- Set `GHL_WEBHOOK_URL` in Vercel only when ready to forward leads
- Optional: replace coach collage photos with dedicated headshots when available
