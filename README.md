## Cursor-based agentic development — seminar doc + pitch deck (local)

This repo contains a **doc website + slide-style deck mode** for a 1-hour internal seminar aimed at senior developers.

### Run locally

```bash
npm install
# Default is http://localhost:3000
# Use a custom port if you have other dev servers running:
npm run dev -- --port 5174
```

- Docs: `http://localhost:5174/docs/intro`
- Deck mode: `http://localhost:5174/deck`
- Sources: `http://localhost:5174/docs/references`

### Notes

- The content is authored in `src/content/docs.tsx`.
- The site is intentionally **local-first** and designed to be demoed live.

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

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
