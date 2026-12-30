---
title: "flipper: port flipper_integration_spec.rb"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-dsl-and-entry"]
deps-rfc: []
est-loc: 630
priority: null
pr: trails#12062
claim: "2026-12-30T03:41:17Z"
assignee: "flipper-entry-and-dsl-specs"
blocked-by: null
closed-reason: null
---

## Context

The end-to-end suite on the Memory adapter: every gate, `Any` / `All`, and
dependent features.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper_integration_spec.rb` (796 lines, 92 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
