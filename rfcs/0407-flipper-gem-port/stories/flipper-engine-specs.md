---
title: "flipper: port the engine and TestHelp specs"
status: in-progress
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-engine"]
deps-rfc: []
est-loc: 480
priority: null
pr: trails#12127
claim: "2026-12-31T17:02:46Z"
assignee: "flipper-engine-specs"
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
