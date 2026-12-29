---
title: "trailmap: test that a development reload warms the stats models' columns"
status: draft
updated: 2026-12-29
rfc: "0136-trailmap"
cluster: null
packages: ["activerecord"]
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

`config/initializers/stats-database.ts` warms the stats models' columns again after a development reload (`if (booted) warmStatsSchemas()` in its `toPrepare` block). trailmap#309 rewrote `test/models/stats-reload.test.ts` to check only that the reloaded models keep the pool, so nothing covers that branch. If it broke, `metricAvailable` (`app/models/parity-metric.ts`) would see no columns and the metric picker would be empty after a reload, with no error.

Related: `stats-to-prepare-returns-its-promise` changes the same block.

## Acceptance criteria

- A test runs the prepare callbacks a second time with `STATS_DB` set and reads `columnNames()` from the reloaded models.
- The test fails when the `if (booted)` line is removed.
