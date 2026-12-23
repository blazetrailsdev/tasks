---
title: "flipper: port the synchronizer specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-sync-adapter"]
deps-rfc: []
est-loc: 380
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Specs only.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/adapters/sync/feature_synchronizer_spec.rb` (258 lines, 19 examples)
- `spec/flipper/adapters/sync/synchronizer_spec.rb` (253 lines, 19 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
