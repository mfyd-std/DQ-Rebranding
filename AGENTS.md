# Repository Instructions

Start with `README.md`, `CONTRIBUTING.md`, and `docs/PROJECT_BRIEF.md` before changing application code or docs.

- Run `npm run lint` (zero warnings) and `npm run build` before committing UI changes.
- Keep `legacy/` read-only as parity reference; apply fixes in `app/` and `components/`.
- Do not commit directly to `main`; use a feature branch and pull request.
- Do not use em dash characters in repository documents; use a hyphen or space.

## Agent skills

### Issue tracker

Technical issues, specs, and implementation tickets for this repo live in GitHub Issues (`mfyd-std/DQ-Rebranding`). See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical triage labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout (`GLOSSARY.md` and `docs/adr/` at repo root). See `docs/agents/domain.md`.
