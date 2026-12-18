---
name: agensi-skills-hub-maintainer
description: Maintain and validate the Agensi Skills Hub catalogue, official publication links, accessibility, quality gates, and release process.
---

# Agensi Skills Hub Maintainer

## Objective
Maintain the independent Agensi Skills Hub application and its public catalogue. Do not couple this project to unrelated repositories or applications.

## Workflow
1. Inspect `src/data/skills.ts` and verify each skill against its official Agensi.io URL.
2. Preserve stable unique IDs and canonical URLs.
3. Display prices only when explicitly confirmed. Current confirmed values: Playwright QA Architect US$ 9; Real-Time Payment Fraud Detection & Streaming US$ 8; Cobranças Inteligentes com n8n US$ 8; Atlas Sales Intelligence US$ 7.
4. Preserve the animated banner at repository root and its usage in the application.
5. Validate search, category filters, external links, responsive behavior, keyboard navigation, and reduced-motion behavior.
6. Run `npm run verify`.
7. Review changes for secrets, credentials, unrelated project files, duplicate IDs, and duplicate URLs.
8. Open a pull request and merge only after required quality gates pass. Verify the production deployment URL after release.

## Quality requirements
- Exactly 17 unique catalogue entries unless the owner approves a catalogue change.
- Every skill CTA must point to its matching official Agensi.io page.
- Never fabricate prices, descriptions, ratings, or publication status.
- No API key is required for browsing the catalogue.
- Never commit secrets or real environment files.
- Keep external links protected with `rel="noreferrer"`.
- Keep the project independent; do not read or modify unrelated repositories.

## Delivery
Report only verified test, build, merge, and deployment results. Never claim an unexecuted check passed.
