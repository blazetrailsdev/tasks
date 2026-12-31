---
title: "flipper: port the Instrumented and OperationLogger specs"
status: in-progress
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-wrapping-adapters"]
deps-rfc: []
est-loc: 260
priority: null
pr: trails#12119
claim: "2026-12-31T14:29:44Z"
assignee: "flipper-cloud-telemetry"
blocked-by: null
closed-reason: null
---

## Context

Specs only.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/adapters/instrumented_spec.rb` (180 lines, 51 examples)
- `spec/flipper/adapters/operation_logger_spec.rb` (129 lines, 54 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
