This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Contact form email

Copy `.env.example` to `.env.local` and enter the SMTP credentials provided by
your email host. The contact form sends submissions to `SMTP_TO`; it defaults
to `company@draxvane.com`.

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=company@draxvane.com
SMTP_PASS=your-smtp-password
SMTP_FROM="Draxvane Website <company@draxvane.com>"
SMTP_TO=company@draxvane.com
```

For port `465`, the server uses a secure TLS connection. For most other SMTP
ports, it uses STARTTLS automatically. Add these variables to the hosting
platform's environment settings for production deployments.

### Hostinger setup

Use a Hostinger mailbox username and password, not the Hostinger account login:

```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=company@draxvane.com
SMTP_PASS=your-mailbox-password
SMTP_FROM="Draxvane Website <company@draxvane.com>"
SMTP_TO=company@draxvane.com
```

Port `587` can be used instead if SMTP over port `465` is not available.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Performance and SEO notes

- The home hero uses two re-encoded MP4s instead of the original 1080p file:
  `hero-background-540p.mp4` for small screens and `hero-background-720p.mp4`
  for everything else. The original stays in `public/` as a fallback. If the
  hero footage is replaced, regenerate both files and the poster with the same
  versioned filenames so the long-lived cache headers stay correct.
- Header logos use `images/draxvane-logo-header.webp` (420px wide). The full
  1600px logo is kept for schema/social use only.
- Static assets get cache headers in `next.config.mjs`; security headers are
  applied to every route. Do not remove these without measuring a regression.
- SEO metadata is centralised in `app/seo.ts` and `app/structured-data.ts`.
  `app/robots.ts` and `app/sitemap.ts` are generated from the same site URL and
  service list, so new pages should be added there as well.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
