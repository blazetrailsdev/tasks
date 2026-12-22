---
title: "Port Job, its options and setters"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-client]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`job.rb` (391 lines): `Sidekiq::Job`, `Options`, `ClassMethods`, `Setter`; plus `worker_compatibility_alias.rb` (13).

## Acceptance criteria

- [ ] Both files are ported.
- [ ] `job_test.rb` (20), `scheduling_test.rb` (3) and `sharding_test.rb` (4) are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
