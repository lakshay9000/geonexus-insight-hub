# Substack Editorial Refinement

## User-facing changes
- Refine the homepage desk section into a calm, premium editorial presentation while keeping the established GeoNexus360 navy-and-gold identity.
- Show exactly the three newest Substack articles on the homepage, each with available cover, title, excerpt, date, and a clear link to its original article.
- Preserve the `/analysis` archive, search, topic filtering, pagination, and existing feed/cache behavior.

## Technical details
- Centralize canonical-URL deduplication and strict newest-first ordering in a browser-safe utility shared by feed parsing, cached responses, homepage selection, and archive rendering.
- Retain the current 15-minute server-side cache and graceful fallback to previously cached articles on feed errors.
- Add focused tests for date ordering, canonical URL deduplication, and the three-article homepage selection.
- Verify the public RSS feed, homepage and archive rendering, responsive card stacking, and current build diagnostics.
