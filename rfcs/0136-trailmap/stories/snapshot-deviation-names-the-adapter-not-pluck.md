---
title: "DEVIATIONS.md blames pluck casting for the ranking read's cost"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#308 merged a wrong reason. `rails/DEVIATIONS.md` ("The whole-table snapshot is kept in trails only") says the ranking rows cost about 0.7 s, "nearly all of it `pluck` casting each value". Measured afterwards on 20,798 stories, six columns: the bare driver 69 ms, `selectAll` 162 ms, `pluck` 224 ms. Casting is the smaller part; reading rows through the SQLite adapter is the larger (trails story `sqlite3-step-costs-more-than-the-driver-read`).

It matters because that entry says when `app/models/snapshot.ts` can be removed.

## Acceptance criteria

- [ ] The entry gives the measured split and names the trails story in place of `pluck` casting.
- [ ] It still says the snapshot goes when the last row of `scripts/bench-story-reads.ts` is fast.
