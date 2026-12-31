---
title: "flipper: port the Memory and Adapter specs"
status: in-progress
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps:
  - flipper-shared-adapter-tests
  - ci-test-comparison-passes-extra-test-paths
deps-rfc: []
est-loc: 340
priority: null
pr: trails#12130
claim: "2026-12-31T18:29:47Z"
assignee: "flipper-memory-adapter-one-set-class"
blocked-by: null
closed-reason: null
---

## Context

Specs only, plus the `protects its feature list` and
`protects its sync version key` shared examples that the Redis and
ActiveRecord specs reuse.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/adapters/memory_spec.rb` (189 lines, 87 examples)
- `spec/flipper/adapter_spec.rb` (166 lines, 14 examples)
- `spec/support/protects_feature_list.rb` (65 lines)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
