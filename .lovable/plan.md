# GeoNexus360 content integrity and publishing

## What will change
- Remove the hardcoded editorial concept cards from public pages; keep the existing section structure and show a quiet GeoNexus360 desk empty state until original articles exist.
- Keep the live Substack feed and complete YouTube archive intact. Use only actual Shorts records for video cards, with their own title, thumbnail, ID and link; never pair cards by position or fall back to the channel URL. Only show a related-Short link when an article has an explicit matching video ID.
- Add a secure `/editor` authoring workspace and individual `/article/:slug` pages for original articles. Support drafts, published, scheduled and unpublished states; headline, summary, cover, category, author, date, article body, SEO fields, keywords, references and optional related Short. Public pages, metadata and sitemap expose published articles only.
- Improve the hero headline to an upright editorial serif with more balanced mobile and desktop proportions, retaining the existing gold, charcoal, globe and brand tagline.

## Secure publishing and media
- Add profile, separate role, and article records through additive Lovable Cloud migrations with explicit grants and row-level security. Article edits and publishing require the server-verified editor role; public readers can see only published articles.
- Create the first editor access for the verified `connectgeonexus@gmail.com` identity. The database currently has no account for that email, so the user will need to sign in with that same identity before authoring. Upload article covers through Cloud Storage with access scoped to editors.
- Scheduled items remain private until their scheduled publish time; the implementation will include a reliable due-publication path and will not expose drafts or unpublished articles.

## Implementation details
- Keep the existing TanStack Start, Supabase clients, navigation, site styling, and Substack/YouTube API integrations. Add protected server functions for article authoring and public read functions that return only published records.
- Replace static editorial data rendering in the home, World/Global Developments, History, Geopolitics, Politics & Ideas, and Countries surfaces with real article/video records and appropriate empty states; do not invent replacement stories.
- Preserve canonical links and existing page metadata; add unique published-article metadata and sitemap entries only for published articles.
- Validate with the existing parser tests plus new status/visibility checks, database policy review, and browser checks for the public site and the editor sign-in/authoring flow. Do not publish the site.

## Not included
- Writing or inventing articles, changing the site’s navigation or branding, modifying the existing Substack article content, or publishing the website.
