---
title: "Package page's ready count disagrees with its empty ready list"
status: draft
updated: 2026-12-08
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

On `/packages/actionpack` after trailmap#263, the Work column's chips say "ready 2" (later "ready 4"), while the list under them says "No ready stories."

The chips count effective status `ready` (`COUNTED_STATUSES` in `app/controllers/packages-controller.ts`). The list is `Story.claimable()` filtered to the package, which also excludes stories with unmet deps or a claim. Both are correct, but the page reads as a contradiction.

Expected: label the list "Claimable now" with the reason a ready story is missing (a blocker or claim), or make the chip count claimable. Both twins.
