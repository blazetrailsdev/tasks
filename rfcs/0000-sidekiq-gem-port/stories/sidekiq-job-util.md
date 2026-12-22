---
title: "Port JobUtil"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-config-capsule-component]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`job_util.rb` (118 lines): validation, normalising, and the strict-arguments check.

## Acceptance criteria

- [ ] The file is ported.
- [ ] The 45 tests of `job_util_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.

## Notes

Strict arguments ask whether a value survives a JSON round trip. `undefined`, `bigint`, `Date` and class instances have no Ruby counterpart in that check; each must be rejected.
