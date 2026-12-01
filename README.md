# Betty & Barry website

Static site served by Cloudflare Workers (static assets), deployed automatically by Cloudflare Workers Builds on every push to `main`. Same setup as the habitai site.

- `public/` is everything that gets published.
- `wrangler.jsonc` tells Cloudflare to serve `public/` as the Worker named `bettyandbarry`.

Right now `main` holds a simple "coming soon" page to test hosting and the domain. The full pitch site is on the `pitch-site` branch.
