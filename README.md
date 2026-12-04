# Betty & Barry website

Static site served by Cloudflare Workers (static assets), deployed automatically by Cloudflare Workers Builds on every push to `main`. Same setup as the habitai site.

- `public/` is everything that gets published.
- `wrangler.jsonc` tells Cloudflare to serve `public/` as the Worker named `bettyandbarry`.

`main` is the live pitch site. The earlier "coming soon" test page is in git history.

## Waitlist emails

`src/worker.js` serves `public/` and handles `POST /api/waitlist`: it emails each sign-up via Resend.
Sign-ups go to `WAITLIST_TO`, set in `wrangler.jsonc` (contact@bettyandbarry.com).
Set one **secret** on the Worker in Cloudflare (never commit it):

- `RESEND_API_KEY`: a Resend API key with sending access for bettyandbarry.com

Optional `WAITLIST_FROM` overrides the sender (default `waitlist@bettyandbarry.com`).
