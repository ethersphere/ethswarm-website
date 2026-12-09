# What does this PR resolve? 🚀

<!-- One-line summary. Then bullets: the key changes and, briefly, why. Link the staging or preview URL of any page this changes. -->

# Details 📝

<!-- Implementation specifics, trade-offs, gaps recorded in docs/missing-content.md, anything a reviewer needs. -->

# Checklist ✅

- [ ] Branched from the latest `staging` (or `main` for an urgent fix, with the same commit going into `staging`)
- [ ] `npm run check` passes (typecheck, lint, tokens, images)
- [ ] `npm run build` passes (paths under 100 characters, works at a root and under `/bzz/<hash>/`)
- [ ] `npm run test:e2e` passes on the build, or the CI `e2e` job is green
- [ ] UI changes checked in the browser at 1280, 1024 and 768 px
- [ ] A new page is in `PAGES` in `tests/pages.spec.ts`, and out of `tests/known-gaps.ts`
- [ ] Open questions from the Figma frame are in `docs/missing-content.md`, nothing filled in by guess
- [ ] Self-reviewed the diff
