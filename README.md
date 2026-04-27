# Repyar Fleet Site

Marketing website for Repyar's B2B fleet-repair positioning.

## Stack

- Next.js app router
- TypeScript
- CSS with brand tokens based on the assets inside `D:\CodeX\Repyar`

## Local development

```bash
npm install
npm run dev
```

## Production verification

```bash
npm run typecheck
npx next build --webpack
```

## Environment variables

Copy `.env.example` into `.env.local` and update:

- `NEXT_PUBLIC_SITE_URL`: canonical site URL used in metadata
- `NEXT_PUBLIC_CALENDLY_URL`: optional scheduling link for the secondary CTA
- `LEAD_WEBHOOK_URL`: optional webhook target for lead capture handoff

If `LEAD_WEBHOOK_URL` is not configured, the API route still succeeds and logs the lead payload on the server.
