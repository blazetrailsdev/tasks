---
title: "flipper: port the Memoizable specs"
status: in-progress
updated: 2026-12-31
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-wrapping-adapters"]
deps-rfc: []
est-loc: 340
priority: null
pr: trails#12127
claim: "2026-12-31T17:02:46Z"
assignee: "flipper-engine-specs"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 4. `Memoizable` itself landed in `flipper-memory-adapter`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/adapters/memoizable_spec.rb` (407 lines, 71 examples)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
- [ ] A trails test covers a read that is in flight while the same feature is
      enabled: the stale value must not stay memoized.
