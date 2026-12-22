---
title: "flipper: port the engine and TestHelp specs"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-engine"]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Examples in these ranges that build a Cloud instance move to
`flipper-cloud-engine-specs`, with `:610-748`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/engine_spec.rb:1-609`
- `spec/flipper/engine_spec.rb:749-799`
- `spec/flipper/test_help_spec.rb` (135 lines, 9 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
