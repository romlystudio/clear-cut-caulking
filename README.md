# Clear Cut Caulk — Next.js + Sanity Ready

This project is a rebuild of the uploaded Base44 Clear Cut Caulk site into a clean Next.js project that can run locally, deploy to Vercel, and connect to Sanity Studio.

## Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Pages

- `/` Home
- `/services` Services
- `/gallery` Gallery
- `/contact` Contact / Quote
- `/studio` Sanity Studio
- `/api/quote` Quote form API placeholder

## Sanity setup

Create a Sanity project, then add this file:

```bash
cp .env.example .env.local
```

Update `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-06-26
```

Restart the dev server:

```bash
npm run dev
```

Then visit:

```text
http://localhost:3000/studio
```

## Vercel deployment

1. Push this project to GitHub.
2. Import the GitHub repo into Vercel.
3. Add the Sanity environment variables in Vercel Project Settings.
4. Deploy.

## Notes

- The contact form posts to `/api/quote` and logs the data for now.
- Later you can connect `/api/quote` to Resend, Gmail, Sanity write API, or a CRM.
- The uploaded Clear Cut Caulk logo is included in `public/clear-cut-caulk-logo.png`.
- The site keeps the original Base44 visual style and remote image URLs.
