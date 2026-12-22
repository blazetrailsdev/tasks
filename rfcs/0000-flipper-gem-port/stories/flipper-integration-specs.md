---
title: "flipper: port flipper_integration_spec.rb"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-dsl-and-entry"]
deps-rfc: []
est-loc: 630
priority: null
pr: null
claim: null
assignee: null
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
