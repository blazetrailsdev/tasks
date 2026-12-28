---
title: "The parity chart's date axis and labels fit a two-day history"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The parity chart draws a fixed number of date ticks across its range (`vendor/ringo/parity-draw.js:160-169`, ringo's own code). Over a two-day range they repeat and overlap (`Dec 26 Dec 26 Dec 27`), and at 390px the end-of-line labels run past the card. A newly synced repository starts with exactly such a range, so Sidekiq's chart will show it. Seen in the 390px screenshot on trailmap#305.

## Acceptance criteria

- [ ] In ringo, a range with fewer days than ticks draws each day's label once, and the vendored copy is regenerated from that commit.
- [ ] At 390px no tick label overlaps another and no line label leaves the card, shown by a screenshot of a two-day range.
