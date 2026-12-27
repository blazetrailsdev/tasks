---
title: "Port Job, its options and setters"
status: blocked
updated: 2026-12-27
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
pr: sidekiq#2
claim: "2026-12-27T00:01:25Z"
assignee: "sidekiq-job"
blocked-by: "parity-api-credits-generated-members-of-a-plain-object-module: parity:api does not credit the four Options::ClassMethods members of job.rb, which are implemented (sidekiq#1, sidekiq#2)"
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
