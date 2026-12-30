# GeoNexus360

The official GeoNexus360 website, rebuilt with React, TypeScript and Vite. The visual identity follows the original navy-and-gold brand system, with responsive editorial layouts and automatic content feeds.

## Live content feeds

- **YouTube:** Latest channel uploads and their real thumbnails, titles and links are read from the YouTube Data API v3.
- **Instagram:** Latest posts and Reels are read from the official Instagram API with Instagram Login.
- **Substack:** Latest articles are read from the publication RSS feed.

The browser refreshes feeds every 15 minutes. Vercel serverless responses are cached for 15 minutes with stale-while-revalidate.

## Local development

```bash
npm install
cp .env.example .env
npm run dev
```

## Vercel environment variables

- `YOUTUBE_API_KEY`: YouTube Data API v3 key.
- `INSTAGRAM_ACCESS_TOKEN`: Instagram User access token for the GeoNexus360 professional account.
- `INSTAGRAM_API_VERSION`: Graph API version, defaults to `v23.0`.
- `SUBSTACK_FEED_URL`: Optional RSS URL, defaults to `https://geonexus360.substack.com/feed`.

Never expose API credentials in frontend code or commit a real `.env` file.

## Instagram setup required

The Instagram account must be a Creator or Business account and authorize a Meta app using Instagram Login with the `instagram_business_basic` permission. Generate a long-lived token and store it as `INSTAGRAM_ACCESS_TOKEN` in Vercel. The token needs periodic renewal according to Meta's token lifecycle. A personal Instagram account cannot provide this official automatic feed.

## Deploy

Import the `portfolio-rebuild` branch into Vercel. The `api/` directory is deployed as serverless functions. Add the environment variables in Vercel Project Settings before deploying.

## Content integrity

No fake news, placeholder article titles or fabricated social posts are displayed. If a feed is not configured or temporarily unavailable, the site shows a clear empty state and links to the source platform.
