---
title: "The parity graphs chart a row that arrives later on a day already held"
status: draft
updated: 2026-12-28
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

## Context

`ParityDay.refreshFromStats` rebuilds the graphs' projection only when `projectionIsStale` (`app/models/parity-refresh.ts`, twin `ParityDay.stale?` in `rails/app/models/parity_day.rb`) sees a newer day than the one held. A row that reaches the stats database later on a day the projection already holds, such as a later PR's or a backfilled one's, is not charted until a later day is measured. Measured for trailmap#305: 1,130 of production's 41,349 points differed from a fresh rebuild, on days including Dec 17 and Dec 22 2026.

## Acceptance criteria

- [ ] A row added to a day the projection already holds is charted on the next page load, in both apps, with a test on each side.
- [ ] A page load with nothing new still runs no rollup.
