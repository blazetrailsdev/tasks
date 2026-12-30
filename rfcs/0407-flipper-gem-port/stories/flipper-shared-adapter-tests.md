---
title: "flipper: port the shared adapter tests and run them on Memory"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-dsl-and-entry"]
deps-rfc: []
est-loc: 610
priority: null
pr: trails#12062
claim: "2026-12-30T03:41:17Z"
assignee: "flipper-entry-and-dsl-specs"
blocked-by: null
closed-reason: null
---

## Context

Both shared suites ship in the gem so that third-party adapters can run them.
Every later adapter story runs them.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/spec/shared_adapter_specs.rb` (403 lines)
- `lib/flipper/test/shared_adapter_test.rb` (348 lines)
- `test/adapters/memory_test.rb` (9 lines)
- `test/test_helper.rb` (7 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] Both are exported from `@blazetrails/flipper` for other packages'
      adapters, and importing them is the only thing that imports vitest.
- [ ] `parity:test` credits an adapter spec's shared examples; if it cannot,
      the gap is filed against `parity` before an adapter story starts.
