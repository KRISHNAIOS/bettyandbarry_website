# Betty & Barry website

Static site served by Cloudflare Workers (static assets), deployed automatically by Cloudflare Workers Builds on every push to `main`. Same setup as the habitai site.

- `public/` is everything that gets published.
- `wrangler.jsonc` tells Cloudflare to serve `public/` as the Worker named `bettyandbarry`.

`main` is the live pitch site. The earlier "coming soon" test page is in git history.

## Waitlist emails

`src/worker.js` serves `public/` and handles `POST /api/waitlist`: it emails each sign-up via Resend.
The "For business owners" form posts to the same address with `form: "business"`, and its emails start with "Business pilot:".
Set both on the Worker in Cloudflare (Settings > Variables and Secrets); `keep_vars` stops deploys from wiping them:

- `RESEND_API_KEY` (Secret): a Resend API key with sending access for bettyandbarry.com
- `WAITLIST_TO` (Text or Secret): contact@bettyandbarry.com

Optional `WAITLIST_FROM` overrides the sender (default `waitlist@bettyandbarry.com`).
