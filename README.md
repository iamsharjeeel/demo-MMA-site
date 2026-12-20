# Underground Kings MMA (Demo Site)

Standalone multi-page MMA site extracted from the Underground Kings / NPI MMA offering at [newtownpi.com](https://newtownpi.com/). Built for a YouTube demo.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Vercel-ready

## Pages

- `/` — Home
- `/adults` — Adult MMA programs
- `/youth` — Youth MMA programs
- `/coaches` — MMA coaching staff
- `/schedule` — Weekly class lineup
- `/faqs` — FAQs
- `/free-trial` — Free trial lead form
- `/contact` — Contact form

## Local development

```bash
npm install
npm run dev
```

## Lead form / HighLevel

Forms `POST` to `/api/lead`.

| Env var | Purpose |
| --- | --- |
| `GHL_WEBHOOK_URL` | Optional HighLevel inbound webhook URL |

If `GHL_WEBHOOK_URL` is missing, the API returns success and logs that the webhook is not configured (demo-safe). No secrets are hardcoded.

## Build

```bash
npm run build
npm start
```
