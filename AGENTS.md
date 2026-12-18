# Repository instructions — Agensi Skills Hub

This repository is a standalone React + TypeScript + Vite application.

## Scope
- Work only in this repository.
- Do not inspect, copy, or modify unrelated repositories or applications.
- Preserve the supplied animated banner `banner-agensi-skills-hub.gif`.
- Keep official Agensi.io URLs exact.

## Engineering rules
- Keep TypeScript strict.
- Keep catalogue records in `src/data/skills.ts`.
- Do not invent prices. The four explicitly confirmed prices are documented in README.md and SKILL.md.
- Use semantic HTML, accessible labels, visible focus, and reduced-motion support.
- External links must use `target="_blank"` with `rel="noreferrer"`.
- Never commit `.env`, tokens, passwords, or private credentials.

## Required checks
Run `npm run verify` before proposing a merge. The CI workflow runs catalogue validation, typecheck, Node tests, and production build.
