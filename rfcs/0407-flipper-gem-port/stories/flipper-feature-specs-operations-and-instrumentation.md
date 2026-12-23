---
title: "flipper: port feature_spec.rb:1-463"
status: draft
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-dsl-and-entry"]
deps-rfc: []
est-loc: 390
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`#initialize`, `#enabled?`, `#gate`, reserved keys, `#add` to `#inspect`, and
instrumentation.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/feature_spec.rb:1-463`

## Acceptance criteria

- [ ] Every file above ported by name and passing.
