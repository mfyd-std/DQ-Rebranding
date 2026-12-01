# Phase 1 Handover & DNS Cutover Guide

This document covers the technical handover of the Phase 1 Website Source (`mfyd-std/DQ-Rebranding`) to the Pondok Pesantren Daar el-Qolam IT team upon final settlement.

## 1. Phase 1 Deliverable Summary

| Item | Detail |
|---|---|
| Repository | `https://github.com/mfyd-std/DQ-Rebranding` (`main` branch) |
| Production Preview URL | `https://dq-rebranding.netlify.app` |
| Framework | Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4 |
| Hosting Runtime | Netlify (`@netlify/plugin-nextjs`, Node 22, `.next` publish directory) |
| Prerendered Routes | 19 static/SSG paths (`/`, `/tentang`, `/program`, `/dq3`, `/jelajahi`, `/blog`, 7 `/blog/[slug]` articles, `/kontak`, `/robots.txt`, `/sitemap.xml`, `/_not-found`) |
| Legacy URL Redirects | 10 permanent `301` rules configured in `netlify.toml` |
| Legacy Reference Archive | `legacy/` directory (read-only parity archive) |

See `GLOSSARY.md` and `docs/adr/0001-phase-1-static-nextjs-scope.md` for the boundary between Phase 1 (static Next.js handover) and Phase 2 (future CMS, database, and editorial workflow).

## 2. Repository & Deployment Transfer

### A. GitHub Repository (`mfyd-std/DQ-Rebranding`)

1. Confirm the receiving GitHub user or organization account provided by the Daar el-Qolam IT team.
2. In GitHub **Settings -> General -> Danger Zone -> Transfer ownership**, transfer `mfyd-std/DQ-Rebranding` to the receiving account/organization (or invite the receiving account as Admin under **Settings -> Collaborators** first).
3. Accept the transfer confirmation email on the receiving GitHub account.

### B. Netlify Deployment (`dq-rebranding`)

After the receiving GitHub account has access to `DQ-Rebranding`:

- **Recommended option:** Import `DQ-Rebranding` into the Daar el-Qolam IT team's own Netlify account (**Add new site -> Import an existing project -> GitHub**). `netlify.toml` already configures `npm run build`, `.next`, `NODE_VERSION = "22"`, and `@netlify/plugin-nextjs`.
- **Alternative option:** Transfer the existing Netlify site (`dae763d0-d373-49b0-898a-19af10ce1d5b`) between Netlify teams if team transfer is enabled on the account.

## 3. Custom Domain DNS Cutover (`daarelqolam.ac.id`)

DNS management for `daarelqolam.ac.id` remains under the Daar el-Qolam IT team's control.

1. In the Netlify site dashboard, open **Domain management -> Add a domain** and register `daarelqolam.ac.id` and `www.daarelqolam.ac.id`.
2. In the DNS provider for `daarelqolam.ac.id`, apply Netlify's DNS targets:
   - **Apex (`@` / `daarelqolam.ac.id`):** `A` record to Netlify's load balancer (`75.2.60.5`), or `ALIAS`/`ANAME` to `apex-loadbalancer.netlify.com` if supported by the DNS provider.
   - **`www` subdomain:** `CNAME` record pointing `www` to the site's `*.netlify.app` hostname.
3. If Cloudflare or another reverse proxy sits in front of DNS, temporarily switch proxy status to **DNS Only** during initial SSL provisioning so Let's Encrypt can verify the domain cleanly (avoiding SSL handshake 525 errors). If proxy mode is re-enabled afterward, set SSL/TLS mode to **Full (strict)**.
4. In Netlify **Domain management -> HTTPS**, click **Verify DNS configuration** and **Provision certificate**.

## 4. Enabling Search Engine Indexing (`robots.txt`)

Staging builds default to `Disallow: /` in `app/robots.ts` so the `*.netlify.app` preview URL is not indexed prior to domain cutover.

When `https://daarelqolam.ac.id` is live with valid HTTPS:

1. Update `SITE_URL` in `lib/site.ts` to `https://daarelqolam.ac.id` via a pull request and merge to `main` so canonical metadata, Open Graph URLs, and `/sitemap.xml` point to the production domain.
2. In Netlify **Site configuration -> Environment variables**, set:
   - `NEXT_PUBLIC_ALLOW_INDEXING=true`
3. Run **Deploys -> Trigger deploy -> Clear cache and deploy site**.
4. Verify `https://daarelqolam.ac.id/robots.txt` returns `Allow: /` and references `https://daarelqolam.ac.id/sitemap.xml`.

## 5. Content Maintenance & Operational Notes

- **News articles:** Edit `posts` in `app/blog/blog-data.ts` and place `.webp` images inside `public/images/`.
- **Navigation and site metadata:** Configured in `components/site-navigation.ts` and `lib/site.ts`.
- **Verification before merging changes:** Run `npm run lint` (zero warnings) and `npm run build` (19/19 routes prerendered).
- **Secret hygiene:** Never commit `.env` or `.env.local` files; `.env.example` contains placeholders only.
- **Known Phase 1 follow-ups (outside Phase 1 freeze):**
  - Physical iOS Safari and Android Chrome check on the final production URL.
  - Optional replacement of the legacy Google Maps `pb` embed query string in `app/kontak/page.tsx` with the latest verified Google Place ID embed if needed.
