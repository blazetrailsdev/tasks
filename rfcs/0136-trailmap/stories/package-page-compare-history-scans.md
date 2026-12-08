---
title: "/packages/:name scans the compare tables per gate; seconds per load"
status: draft
updated: 2026-12-08
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

`/packages/:name` took about 10s for actionpack and 5s for activerecord against the live stats DB when trailmap#263 was shot.

`PackagesController#show` (`app/controllers/packages-controller.ts`, the `GATES` loop) reads every row of `api_compare_stats`, `test_compare_stats` (twice: tests and assertions) and `api_compare_privates_stats` `WHERE package IN (compareKeys)` over every PR. In `stats-job.db` those tables have a unique index on `(merge_commit_sha, package)` only, so a `package`-only filter scans the table.

Expected: a page load in well under a second. Options:

- a `(package, pr_number)` index on the compare tables, which the stats-sync migration owns;
- serve the history from the `parity_days` projection (Hub), which `/graphs/parity` already keeps per package per day.

Both twins.
