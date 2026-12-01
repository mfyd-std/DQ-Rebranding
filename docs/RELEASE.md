# DQ Next.js release

## Scope

Phase 1 delivers the static Next.js 15 App Router website (`mfyd-std/DQ-Rebranding`) replacing the legacy static HTML site while preserving approved visual design and geometry. See `GLOSSARY.md` and `docs/adr/0001-phase-1-static-nextjs-scope.md` for Phase 1 vs Phase 2 boundaries (CMS, database, and editorial auth belong to Phase 2).

## Verification

- `npm run lint` passes with zero warnings (`eslint . --max-warnings=0`). Note: Next.js emits a non-fatal build notice that `@next/eslint-plugin-next` is not directly wired in flat ESLint config.
- `npm run build` prerenders 19/19 static/SSG routes (`/`, `/tentang`, `/program`, `/dq3`, `/jelajahi`, `/blog`, 7 `/blog/[slug]` articles, `/kontak`, `/robots.txt`, `/sitemap.xml`, `/_not-found`).
- `npm audit --omit=dev` reports 0 production vulnerabilities. Full dev dependency audit retains non-runtime moderate findings in the ESLint/typescript-eslint toolchain.
- Phase 1 closure PR #18 (`b855628`) closed issues `#10` through `#16`:
  - Verified dialable `tel:` links on footer and `/kontak` without masking.
  - Optional email appended to `/kontak` WhatsApp payload only when filled.
  - Populated all 7 news articles with verified official Daar el-Qolam 3 news content and centralized WhatsApp share link generation (`lib/site.ts`).
  - Activated interactive `/blog` category filter (`Semua`, `Akademik`, `Prestasi`, `Kegiatan`) and route metadata without serializing article bodies into the client bundle.
  - Audited and unified `.dark` mode contrast across secondary pages via CSS custom properties in `app/globals.css`.
  - Added launch SEO defaults (`app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, SVG favicon, and `.env.example` documenting `NEXT_PUBLIC_ALLOW_INDEXING`).

## Deployment

- Existing Netlify site ID: `dae763d0-d373-49b0-898a-19af10ce1d5b`
- Production URL: `https://dq-rebranding.netlify.app/`
- Verified production deploy (`6b0e7c58f5b8865047db6eea`) matches `origin/main` `b8556281cdacf2191320cc96af4c391a4d09956c`.
- `netlify.toml` sets `npm run build`, `.next` publish directory, `NODE_VERSION = "22"`, `@netlify/plugin-nextjs`, and 10 legacy `301` redirects.
- Rollback: restore a previous published deployment from Netlify Deploys if live verification fails. Do not delete the `legacy/` archive.

## Cutover & Handover

See `docs/HANDOVER.md` for repository/Netlify ownership transfer steps, custom domain DNS configuration for `daarelqolam.ac.id`, and activating `NEXT_PUBLIC_ALLOW_INDEXING=true` at go-live.
