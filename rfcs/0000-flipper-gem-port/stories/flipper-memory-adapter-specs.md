---
title: "flipper: port the Memory and Adapter specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-shared-adapter-tests"]
deps-rfc: []
est-loc: 340
priority: null
pr: null
claim: null
assignee: null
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
