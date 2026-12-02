# Betty & Barry website

Static site served by Cloudflare Workers (static assets), deployed automatically by Cloudflare Workers Builds on every push to `main`. Same setup as the habitai site.

- `public/` is everything that gets published.
- `wrangler.jsonc` tells Cloudflare to serve `public/` as the Worker named `bettyandbarry-website`.

`main` is the live pitch site. The earlier "coming soon" test page is in git history.

## Waitlist emails

`src/worker.js` serves `public/` and handles `POST /api/waitlist`: it emails each sign-up via Resend.
Set these as **secrets** on the `bettyandbarry-website` Worker in Cloudflare (never commit them):

- `RESEND_API_KEY`: a Resend API key with sending access for bettyandbarry.com
- `WAITLIST_TO`: the inbox that receives sign-ups (comma-separate several)

Optional `WAITLIST_FROM` overrides the sender (default `waitlist@bettyandbarry.com`).
