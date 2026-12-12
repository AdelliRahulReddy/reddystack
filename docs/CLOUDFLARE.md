# Cloudflare setup (owner steps)

Everything here is done once. Steps marked **you** happen in the Cloudflare
dashboard; the agent does the rest after you paste the IDs it asks for.
Nothing touches reddystack.com DNS until the last section, and only on your word.

## 1. Account and plan (you)
1. Sign up or log in at dash.cloudflare.com.
2. Workers & Pages > Plans > choose **Workers Paid** ($5/month).

## 2. Database and storage (you)
1. Storage & Databases > D1 > **Create** > name `reddystack`. Copy the **Database ID**.
2. Storage & Databases > R2 > **Create bucket** > name `reddystack-cache`.
3. Give the agent the Database ID. It goes into `wrangler.jsonc` (both `REPLACE_D1_ID`).

## 3. Log the agent's terminal in (you, once)
Run `npx wrangler login` in the project folder and approve in the browser.

## 4. Schema and data (agent)
1. `npm run db:migrate`: creates the tables and the USD clinic packages.
2. Supabase > SQL editor: you run `scripts/supabase-export.sql` and save the
   one result cell as `supabase-export.json` in the project folder (it is gitignored).
3. `node scripts/supabase-to-d1.mjs supabase-export.json d1-import.sql`
4. `npx wrangler d1 execute reddystack --remote --file d1-import.sql`
5. Enable Cloudflare Email Sending for reddystack.com and keep the ENQUIRY_EMAIL binding. Existing inbound mail routing is independent.

## 5. Deploy (agent, on your word)
`npm run deploy:staging` now deploys the live Worker for reddystack.com and www (workers.dev is off since 2026-11-26). Hold `.env.local` out of the build first (see AGENTS.md).

## 6. Lock the admin (you)
Zero Trust > Settings: pick a team name (gives `<team>.cloudflareaccess.com`).
Login method: **One-time PIN** (codes go to your email).

While on workers.dev (staging):
- Workers & Pages > reddystack > Settings > Domains & Routes > workers.dev >
  **Enable Cloudflare Access**. This locks the whole staging site (fine for testing).
- Zero Trust > Access > Applications: open the app this created and copy its
  **Audience (AUD) tag** and your team domain to the agent (into `wrangler.jsonc`,
  then redeploy). Without them every admin save is refused.

After the domain moves to Cloudflare (section 7):
- FIRST remove the whole-Worker protection (Worker > Access tab), or it would
  lock the public site on reddystack.com too. Only /admin and /api/admin stay locked.
- Zero Trust > Access > Applications > **Add** > Self-hosted.
  - Domains: `reddystack.com/admin` and `reddystack.com/api/admin` (add `www.` too).
  - Policy: Allow, Include > Emails > `rahul@reddystack.com`.
- This new app has a **different AUD tag**: give it to the agent so `ACCESS_AUD`
  in `wrangler.jsonc` is swapped and redeployed. Until it matches, every admin
  save is refused (safe by default).

Builds and `next dev` read the real D1 through the `build` environment in
`wrangler.jsonc` (worker name `reddystack-build`, set by `next.config.mjs`),
because Access on the real Worker blocks wrangler's remote link. The top-level
D1 bindings have no `"remote": true` on purpose: `opennextjs-cloudflare deploy`
opens the same link and would be blocked too.

`npm run preview` passes `--local-upstream localhost:8787`: without it wrangler
treats local requests as reddystack.com (the first route), the apex redirect
sends them to the live www site, and the checks quietly test production.

Before the switch: copy `NEXT_PUBLIC_GA_MEASUREMENT_ID` from Vercel into
`.env.local` (it is baked in at build time), or analytics stops.

## 7. Switch the domain (only on your word)
1. Cloudflare > Add a domain > `reddystack.com` (Free plan is enough). Cloudflare
   copies the existing DNS records: check **every** record against Hostinger
   first: MX (email), TXT (SPF, Resend DKIM, Google verification), CNAME.
2. Hostinger > Domains > reddystack.com > Nameservers > change to the two
   Cloudflare nameservers. Email keeps working if the MX/TXT records match.
3. Workers & Pages > reddystack > Settings > Domains & Routes > add custom
   domains `reddystack.com` and `www.reddystack.com`.
4. Set up the Access application from section 6.
5. Rollback: point the records back at Vercel (the old site stays deployed there).

## Done 2026-11-26
reddystack.com and www are Worker custom domains (`routes` in wrangler.jsonc);
workers.dev is off. Rollback values for the old Vercel records are in PROGRESS.md.
