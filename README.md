# GeoNexus360

A modern editorial portfolio for GeoNexus360, built with React, TypeScript and Vite.

## Features
- Responsive editorial homepage with subtle motion and reduced-motion support
- Substack RSS feed via a Vercel serverless function
- Latest YouTube uploads via the YouTube Data API
- Instagram profile entry point (automatic feed integration requires Meta account/API setup)

## Local development
```bash
npm install
cp .env.example .env
npm run dev
```

## Environment variables
- `YOUTUBE_API_KEY`: YouTube Data API v3 key. Keep this server-side; never prefix it with `VITE_`.
- `SUBSTACK_FEED_URL`: optional RSS feed URL; defaults to the GeoNexus360 publication feed.

## Deploy
Import this repository into Vercel. The `api/` directory is automatically deployed as serverless functions. Add the environment variables in Vercel project settings before production deployment.

## Notes
The site currently uses editorial fallback cards if the Substack feed is unavailable. YouTube cards appear when the API key is configured. Instagram is linked to the public profile until the account's Meta integration and permissions are confirmed.
