---
title: "Port Job, its options and setters"
status: in-progress
updated: 2026-12-28
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps:
  - sidekiq-client
  - sidekiq-test-helper-and-config-tests
  - parity-api-credits-generated-members-of-a-plain-object-module
deps-rfc: []
est-loc: 450
priority: null
pr: sidekiq#13
claim: "2026-12-28T16:55:47Z"
assignee: "sidekiq-job"
blocked-by: null
closed-reason: null
---

## Context

`job.rb` (391 lines): `Sidekiq::Job`, `Options`, `ClassMethods`, `Setter`; plus `worker_compatibility_alias.rb` (13).

## Acceptance criteria

- [ ] Both files are ported.
- [ ] Focused tests enqueue with `perform_async`, `perform_in`, `perform_bulk` and `set`.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The upstream tests for this code need the API or Active Job, so they are ported in `sidekiq-job-tests`.
