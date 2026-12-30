---
title: "flipper: port ReadOnly and ActorLimit, with the Strict specs"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-wrapping-adapters"]
deps-rfc: []
est-loc: 470
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

`Strict` itself landed in `flipper-memory-adapter`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/read_only.rb` (28 lines)
- `lib/flipper/adapters/actor_limit.rb` (55 lines)
- `spec/flipper/adapters/read_only_spec.rb` (135 lines, 18 examples)
- `spec/flipper/adapters/composite_read_only_spec.rb` (38 lines, 6 examples)
- `spec/flipper/adapters/strict_spec.rb` (154 lines, 59 examples)
- `spec/flipper/adapters/actor_limit_spec.rb` (89 lines, 48 examples)
- `spec/flipper/adapters/preloaded_missing_spec.rb` (57 lines, 7 examples)
- `test/adapters/actor_limit_test.rb` (20 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
