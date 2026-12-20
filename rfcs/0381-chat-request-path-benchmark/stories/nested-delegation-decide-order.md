---
title: "nested-delegation-decide-order"
status: in-progress
updated: 2026-12-20
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: trails#11613
claim: "2026-12-20T04:50:49Z"
assignee: "chat-bench-cable-pass"
blocked-by: null
closed-reason: null
---

## Context

packages/activesupport/lib/delegation.ts `decide`: run `Delegation.generate(Mid.prototype, ["name"], { to: "leaf" })` and then `Delegation.generate(Top.prototype, ["name"], { to: "mid" })`, with no `signature`. The first `top.name()` returns "leaf"; the second throws `DelegationError: name delegated to leaf, but leaf is nil`. `decide` sees Mid's still-undecided accessor, takes it for a non-function and pins a bare reader on Top, which later hands back Mid's method unbound. Ruby's generated `_.name` (vendor/rails/v8.1.4.1/activesupport/lib/active_support/delegation.rb:136) has no such order dependence. Found in review of trails#11592.

## Acceptance criteria

- Nested delegation without `signature` returns the leaf's value on every call.
- A test in packages/activesupport/test/delegation.trails.test.ts fails before the fix and passes after.
