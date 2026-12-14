---
title: "Decide a package for the other drafts and move them"
status: draft
updated: 2026-12-14
rfc: "0000-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [rehome-single-package-drafts]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

242 drafts have no single package: 168 cite paths in several, 48 cite no package path, 24 have several tags, and 2 are tagged `scripts`. They are listed under "Undecided" in this RFC's `destinations.md`.

## Acceptance criteria

- [ ] Every remaining draft in 0141, 0142, 0154, 0158 and 0189 is tagged by PR with the package whose code changes listed first, then moved to that package RFC, or closed with a reason.
- [ ] `scripts` stories follow the answer to open question 2.
- [ ] No draft is left in the five RFCs.

## Notes

Can be split by bucket; ruby-compat has about half of them.
