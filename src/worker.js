// Serves the static site from public/ and handles waitlist sign-ups.
// POST /api/waitlist emails the details to WAITLIST_TO via Resend.
// Secrets (set in Cloudflare, never in this repo): RESEND_API_KEY, WAITLIST_TO.

const MAX = 200;
const clean = (v) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, MAX);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

async function waitlist(request, env) {
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: "bad_request" }, 400); }
  if (d.company) return json({ ok: true }); // honeypot: bots fill hidden fields

  const email = clean(d.email);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: "email" }, 400);
  if (d.consent !== true) return json({ ok: false, error: "consent" }, 400);
  const missing = ["RESEND_API_KEY", "WAITLIST_TO"].filter((k) => !env[k]);
  if (missing.length) return json({ ok: false, error: "not_configured", missing }, 503);

  const first = (Array.isArray(d.first) ? d.first : []).slice(0, 10).map(clean).join(", ");
  const business = d.form === "business";
  const kind = business ? "Business pilot" : "Waitlist";
  const rows = business ? [
    ["Name", clean(d.name)],
    ["Email", email],
    ["Business", clean(d.trade)],
    ["People", clean(d.team)],
    ["Country", clean(d.country)],
    ["Language", clean(d.language)],
    ["Would hand over first", first],
    ["Consent to pilot emails", "Yes"],
    ["Received", new Date().toISOString()],
  ] : [
    ["Name", clean(d.name)],
    ["Email", email],
    ["Country", clean(d.country)],
    ["Language", clean(d.language)],
    ["Describes them", clean(d.who)],
    ["Would hand over first", first],
    ["Phone", clean(d.phone)],
    ["Assistant", clean(d.persona)],
    ["Consent to beta emails", "Yes"],
    ["Received", new Date().toISOString()],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");
  const html = `<h2>New Betty &amp; Barry ${business ? "business pilot" : "waitlist"} sign-up</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v || "-")}</td></tr>`)
    .join("")}</table>`;

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: env.WAITLIST_FROM || "Betty & Barry waitlist <waitlist@bettyandbarry.com>",
      to: env.WAITLIST_TO.split(",").map((s) => s.trim()),
      reply_to: email,
      subject: `${kind}: ${clean(d.name) || email} (${clean(d.country) || "?"})`,
      text,
      html,
    }),
  });
  if (!r.ok) {
    console.log("resend error", r.status, await r.text());
    return json({ ok: false, error: "send_failed" }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/waitlist") {
      if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);
      return waitlist(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
