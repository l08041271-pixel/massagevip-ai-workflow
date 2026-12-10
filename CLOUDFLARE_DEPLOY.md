# Cloudflare Pages deployment

This repository contains a static MassageVIP Riyadh landing page at the repository root.
Cloudflare Pages should use the GitHub repository `l08041271-pixel/massagevip-ai-workflow`.

## Build settings
- Framework preset: None
- Build command: leave blank
- Build output directory: `/` (repository root)
- Production branch: `main`

The `functions/api/go.js` Pages Function redirects visitors to the official WhatsApp contact link and asynchronously records the click through the existing public tracking API. Tracking is best-effort and must not block the redirect.

## Preview validation
Open the Cloudflare Pages preview URL and verify:
1. The landing page renders on desktop and mobile.
2. `/api/go?source=website` redirects to WhatsApp.
3. The tracking event appears in the MassageVIP operations dashboard.
4. No credentials are exposed in browser source.

Do not merge this branch or change the production branch until the preview is verified.