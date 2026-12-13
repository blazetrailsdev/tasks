---
title: "Campfire: Solid Cable, Cache and Queue schemas and the queue worker"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11390
claim: "2026-12-13T02:30:06Z"
assignee: "campfire-mentionees-test-user-path-missing-from-render"
blocked-by: null
closed-reason: null
---

## Context

`examples/campfire/config/cable.ts`, `config/environments/development.ts` and `production.ts:24,33` configure Solid Cable, Solid Cache and Solid Queue, but `db/` has no `cable_schema` / `cache_schema` / `queue_schema` and no worker process. Upstream: `vendor/campfire/v1.5.13/config/database.yml`, `vendor/campfire/v1.5.13/db/*_schema.rb`, `vendor/campfire/v1.5.13/Procfile` / `bin/jobs`.

**Corrected premise (trails#11390 review).** Campfire v1.5.13 has no Solid stack: its `config/database.yml`
is primary only, there is no `db/*_schema.rb` for the three gems, and `Procfile` runs Redis and Resque. The
source for the schemas, database entries and worker is the gems' own install templates.

## Acceptance criteria

- The three Solid schemas and their database entries are ported from the gems' install templates.
- `bin/dev` / `Procfile.dev` runs the Solid Queue worker.
- A boot with `bin/trails db:prepare` creates all four databases.
