---
title: "flipper: port the engine and TestHelp specs"
status: draft
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-engine"]
deps-rfc: []
est-loc: 480
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The rest of `engine_spec.rb` (`:355-567` and `:610-748`) needs Cloud and is in
`flipper-cloud-engine-specs`. The Cloud examples of `test_help_spec.rb` move
to `flipper-cloud-entry`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/engine_spec.rb:1-354`
- `spec/flipper/engine_spec.rb:568-609`
- `spec/flipper/engine_spec.rb:749-799`
- `spec/flipper/test_help_spec.rb` (135 lines, 9 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
