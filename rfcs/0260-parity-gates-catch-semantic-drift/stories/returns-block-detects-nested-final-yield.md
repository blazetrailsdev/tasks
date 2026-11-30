---
title: "returns_block? detects yield in a final if/case/begin arm"
status: done
updated: 2026-11-29
rfc: "0260-parity-gates-catch-semantic-drift"
cluster: null
packages: []
deps:
  - converge-returns-block-nested-final-yield-pairs
deps-rfc: []
est-loc: 120
priority: null
pr: trails#10904
claim: "2026-11-29T23:43:37Z"
assignee: "returns-block-detects-nested-final-yield"
blocked-by: null
closed-reason: null
---

## Context

`returns_block?` in `scripts/api-compare/extract-ruby-api.rb` (trails#10874) reads only a method's literal last statement. A `yield` reached through a final `if` / `unless` / `case` arm, or the body of a `begin … ensure` / `rescue`, is not counted, so each package's count in `scripts/api-compare/returns-block-mark.json` is a floor (`docs/parity-gates.md`, returns-block ratchet).

## Acceptance criteria

- [ ] `returns_block?` descends into the value-producing positions of a final `if`/`unless`/`case`/`begin` (every arm, the `begin` body, not `ensure`) and records `returnsBlock` when any arm ends in `yield`, a block ending in `yield`, or a forwarded `&block`.
- [ ] Fixture tests cover each shape in `report-void-returns.test.ts`.
- [ ] Newly found pairs are converged (return the block's value) or the PR stays inside the mark; the mark is never raised.
