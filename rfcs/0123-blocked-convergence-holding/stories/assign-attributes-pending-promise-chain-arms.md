---
title: "activerecord: assign-attributes-pending-promise-chain-arms"
status: blocked
updated: 2026-12-14
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "activerecord"
deps:
  - reopen-rfc-0087-constructor-arm-for-association-io-at-assignment
  - recut-0087-era-stories-against-the-assignment-io-amendment
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-10-08T12:23:18Z"
assignee: "default-scope-override-reads-the-default-scope-method-owner"
blocked-by: "waits on recut-0087-era-stories-against-the-assignment-io-amendment: attribute-assignment.ts now sequences through resumingAssignment, but its receipts are still CONVERGEABLE against this story and need a verdict against the RFC 0087 amendment"
closed-reason: null
---

## Context

`packages/activerecord/src/attribute-assignment.ts` `_assignAttributes` and
`assignNestedParameterAttributes` return `Promise<void> | void` and thread a `pending`
promise through the loop, so an awaitable `_assignAttribute` (an association writer reached
from `update` / `create`) is sequenced while the constructor path stays synchronous
(RFC 0087). Rails' bodies (`vendor/rails/v8.0.2/activerecord/lib/active_record/attribute_assignment.rb:6-28`)
are a plain `each` with three arms and two trailing `if`s. The chain adds four `if`s to
`_assignAttributes` and two to `assignNestedParameterAttributes` in
`pnpm parity:api:arms:report --package=activerecord --direction=invented`; both carry
`@inventedArm if`.

## Acceptance criteria

- [ ] `_assignAttributes` has Rails' arms only: the `each` with `include?("(")` / `is_a?(Hash)` / else, then the two trailing `if`s.
- [ ] `assignNestedParameterAttributes` is `pairs.each { |k, v| _assign_attribute(k, v) }` with no `pending` arm.
- [ ] `new Foo({ ... })` still assigns synchronously and `update` / `create` still await association writes.
- [ ] Both `@inventedArm if` receipts are deleted and the invented report shows no row for either.

## Re-cut 2026-11-25 against RFC 0087 "Amendment 2026-11-25"

Supersedes the acceptance criteria above.

- [ ] Determine whether any key assigned after an I/O-bearing association key reads that association's state before the I/O settles. If none does, hand each writer promise to the capture in order (no chain in `_assignAttributes` / `assignNestedParameterAttributes`), reaching Rails' arms (`attribute_assignment.rb:6-28`), and delete both `@inventedArm if` receipts.
- [ ] If one does, `pnpm tasks block` this story on an operator ruling naming the case; do not rewrite the receipt.
