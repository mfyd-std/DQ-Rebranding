# 0001. Close Phase 1 as static Next.js without CMS

Status: accepted

Phase 1 of the Daar el-Qolam website closes and hands over on the current Next.js App Router codebase using local static data (`app/blog/blog-data.ts`), without a CMS, database, or authentication layer.

## Considered Options

- **Close Phase 1 on static Next.js (chosen):** Prerenders all routes cleanly on Netlify with zero runtime backend dependencies, unblocking final fixes and client handover.
- **Keep Phase 1 open until Payload CMS is integrated:** Delays handover and requires database provisioning, auth, and editorial migration that belong to a larger scope.

## Consequences

- News items and copy updates during Phase 1 happen through code edits in `app/blog/blog-data.ts` and `app/` pages.
- CMS integration, database setup, and dynamic content workflows are deferred to a separate Phase 2 engagement.
