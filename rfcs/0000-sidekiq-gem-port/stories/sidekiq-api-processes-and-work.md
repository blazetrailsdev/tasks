---
title: "Port the API: ProcessSet, WorkSet and ProfileSet"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-api-sets, sidekiq-manager-and-launcher]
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

`api.rb:986-1469`: `ProcessSet`, `Process`, `WorkSet`, `Work`, `ProfileSet`, `ProfileRecord` and `IterableJobQuery`; plus `paginator.rb` (77 lines).

## Acceptance criteria

- [ ] Lines 986-1469 and `paginator.rb` are ported.
- [ ] `parity:api` lists nothing missing in `api.rb`.
- [ ] The rest of `api_test.rb` (78 in all), `paginator_test.rb` (13) and `iterable_job_query_test.rb` (7) are ported under their Ruby names and pass.

## Notes

`ProfileSet` only reads Redis, so it is ported even though the profiler is not: it shows profiles recorded by Ruby workers.
