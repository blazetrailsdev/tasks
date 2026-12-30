---
title: "Make assertions.ts default messages lazy so inspect never runs on a passing assertion"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12089
claim: "2026-12-30T20:50:22Z"
assignee: "assertion-default-messages-evaluate-on-the-passing-path"
blocked-by: null
closed-reason: null
---

## Context

Minitest builds a default message in a block, so its formatting never runs when the assertion passes.
Most helpers in `packages/activesupport/lib/testing/assertions.ts` now do the same through
`message(msg, …, () => …)` or a thunk that `assert` calls only when it fails (`:723-730`). Two still
pass a template literal, so `inspect(actual)` runs on every passing call:

- `assertPredicate` (`:740-750`)
- `assertNotPredicate` (`:753-763`)

## Acceptance criteria

- [ ] Both helpers pass `assert` a thunk, as their siblings do.
- [ ] A test asserts that a passing `assertEmpty` over a null-prototype object, and a passing
      `assertPredicate`, neither throws nor calls `inspect`. The `assertPredicate` half fails before the
      change.
