---
title: "/graphs/parity is unlinked since trailmap#263: retire it or link it again"
status: draft
updated: 2026-12-08
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

trailmap#263 moved the parity charts onto `/packages/:name` and took "Parity" out of the nav. `/graphs/parity` is now reachable only by URL. It stays because of two callers: `scripts/gate-ringo-parity.ts` diffs `/graphs/parity/data` against ringo, and `scripts/drive-e2e.ts:123` reaches the page with `Turbo.visit`.

What is left with no reader: the page (`app/views/parity-graphs/show.html.tse`, `_cards.html.tse`), `app/assets/javascripts/parity-graphs.js`, `parity-page.css`, the vendored `vendor/ringo/parity-draw.js` and `parity.css`, and the Rails twin's equivalents.

Decide: retire the page (keep only `data` for the gate, drop the vendored drawing and its `scripts/vendor-ringo.sh` steps, drop the drive-e2e leg), or link it again somewhere. Either way, both twins land in one PR.
