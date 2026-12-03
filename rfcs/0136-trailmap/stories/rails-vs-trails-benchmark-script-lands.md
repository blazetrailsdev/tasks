---
title: "Land the Rails-vs-trails benchmark script in trailmap"
status: in-progress
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trailmap#239
claim: "2026-12-03T21:41:35Z"
assignee: "audit-raw-500s-on-a-missing-file"
blocked-by: null
closed-reason: null
---

## Context

`scripts/bench-rails-vs-trails.mjs` (currently uncommitted in the main trailmap checkout) benchmarks the trails app against trailmap-rails on the same pages. For each page and each app it runs a warm-up, 15–30 sequential requests (p50/p95/p99), 8 concurrent clients for N seconds (req/s, p95 under load), and samples peak memory with `docker stats`.

Known caveats to settle when landing it:

- The apps read different stats databases: `STATS_DB` is `stats-job.db` for trails and `stats.db` for Rails.
- Listener addresses change on every deploy. The script reads them with `dokku network:report`, which needs root, so `TRAILS_URL` and `RAILS_URL` are needed when running without it.
- Memory must be sampled asynchronously. A synchronous `docker stats` call stalled every client, which is a fixed bug.

## Acceptance criteria

- The script lands in trailmap through a PR, with a `docs/` note on how to run it and read the table.
- Its output can be saved as JSON, so runs can be compared across trails bumps.
