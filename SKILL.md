---
name: agensi-skills-hub-maintainer
description: Maintain and validate the Agensi Skills Hub catalogue, official publication links, accessibility, quality gates, and release process.
---

# Agensi Skills Hub Maintainer

## Objective
Maintain the independent Agensi Skills Hub application and its public catalogue. Do not couple this project to unrelated repositories or applications.

## Workflow
1. Inspect `src/data/skills.ts` and verify each skill against its official Agensi.io URL or the creator profile when an individual publication URL is not available.
2. Preserve stable unique IDs and canonical URLs. Never invent Agensi listing slugs.
3. Display prices only when explicitly confirmed by the creator profile or current creator screenshots.
4. Preserve the animated banner at repository root and its usage in the application.
5. Validate search, category filters, external links, responsive behavior, keyboard navigation, and reduced-motion behavior.
6. Run `npm run verify`.
7. Review changes for secrets, credentials, unrelated project files, duplicate IDs, and duplicate official listing URLs.
8. Open a pull request and merge only after required quality gates pass. Verify the production deployment URL after release.

## Catalogue integrity
- Maintain all 21 catalogued records and their unique IDs.
- Every record must use its canonical Agensi skill URL. Do not replace an individual listing with a guessed slug or generic creator link.
- Keep all 21 official listing URLs unique.
- The Tozato AI Core Demo entry belongs to the existing `Software Engineering` category and links to `https://www.agensi.io/skills/tozato-ai-core-demo`.
- Display the demo listing price only while the Agensi publication continues to show US$ 30.
- Do not fabricate prices, ratings, descriptions, or publication status.

## Quality requirements
- No API key is required for browsing the catalogue.
- Never commit secrets or real environment files.
- Keep external links protected with `rel="noreferrer"`.
- Keep the project independent; do not read or modify unrelated repositories.

## Delivery
Report only verified test, build, merge, and deployment results. Never claim an unexecuted check passed.
