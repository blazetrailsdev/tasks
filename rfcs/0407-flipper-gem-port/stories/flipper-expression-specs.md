---
title: "flipper: port the expression specs"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-dsl-and-entry"]
deps-rfc: []
est-loc: 670
priority: null
pr: trails#12062
claim: "2026-12-30T03:41:17Z"
assignee: "flipper-entry-and-dsl-specs"
blocked-by: null
closed-reason: null
---

## Context

These build expressions with `Flipper.property` and friends, so they follow
the entry module. `SemVer.json` is a table of cases, not counted in the size.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `spec/flipper/expression_spec.rb` (349 lines, 43 examples)
- `spec/flipper/expression/builder_spec.rb` (258 lines, 44 examples)
- `spec/flipper/expression_pruning_property_spec.rb` (97 lines, 1 example)
- `spec/flipper/expressions/sem_ver_spec.rb` (105 lines, 42 examples)
- `spec/fixtures/expressions/SemVer.json` (128 lines)

## Acceptance criteria

- [ ] Every file above ported by name and passing.
