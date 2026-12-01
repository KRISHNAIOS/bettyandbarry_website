# Betty & Barry website

Static site served by Cloudflare Workers (static assets), deployed automatically by Cloudflare Workers Builds on every push to `main`. Same setup as the habitai site.

- `public/` is everything that gets published.
- `wrangler.jsonc` tells Cloudflare to serve `public/` as the Worker named `bettyandbarry`.

`main` is the live pitch site. The earlier "coming soon" test page is in git history.
