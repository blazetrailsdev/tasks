---
title: "Time#minus declares a result type for each operand"
status: draft
updated: 2027-01-01
rfc: "0308-date"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Time - Numeric` is always a Time, and `Time - Time` is always a Float (`time_minus`,
`vendor/ruby/v3.3.11/time.c:4489`). trails declares one signature that returns `Time | number` for
every operand (`packages/date/lib/time.ts:1901`), so a caller must cast. About 30 calls in
`packages/` cast the result with `as Time` or `as number`, among them
`packages/activejob/test/queuing.test.ts:28` and
`packages/activejob/test/test-helper.test.ts:1221` and `:1253`, where
`HelloJob.set({ waitUntil: Time.now().minus(100) })` does not compile since RFC 0486 typed `SetOptions`.
`TimeWithZone#minus` already has an overload for each operand
(`packages/activesupport/lib/time-with-zone.ts:562`).

## Acceptance criteria

- `Time#minus` declares `minus(offset: number | bigint | Rational): Time` and `minus(other: Time): number`, with no run-time change.
- The `as Time` and `as number` casts this makes redundant are removed, including the three in Active Job's tests.
- A type test in `packages/date/dx-tests/` asserts both results.
