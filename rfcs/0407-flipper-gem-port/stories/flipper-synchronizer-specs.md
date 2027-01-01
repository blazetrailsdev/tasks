---
title: "flipper: port the synchronizer specs"
status: in-progress
updated: 2027-01-01
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-sync-adapter"]
deps-rfc: []
est-loc: 380
priority: null
pr: trails#12157
claim: "2027-01-01T10:21:38Z"
assignee: "flipper-pstore-adapter"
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
