---
title: "fugit and mail make the to_a / merge! calls Rails makes and join both protocol enrollments"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: protocol
packages:
  - "fugit"
  - "mail"
  - "parity"
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11230
claim: "2026-12-07T15:01:13Z"
assignee: "call-args-ivar-equality-requires-ivar-ref"
blocked-by: null
closed-reason: null
---

## Context

In the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`, measured at trails `9265476771`), adding fugit and mail to `enrollment.protocolCall` raises three call mismatches:

- `fugit duration.ts to_long_s → to_a` (`vendor/fugit` `Fugit::Duration#to_long_s`)
- `fugit nat.ts simple_h → to_a` (`Fugit::Nat` `simple_h`)
- `mail indifferent-hash.ts to_hash → merge!` (`Mail::IndifferentHash#to_hash`)

Both packages add no missing member under `protocolDefinition`.

## Acceptance criteria

- `pnpm parity:api` reports none of the missing members above, and `pnpm parity:api:calls` is green, with `fugit` and `mail` added to both `enrollment.protocolDefinition` and `enrollment.protocolCall` in `parity.config.ts`.
- Each member is ported from the cited Ruby body by CLAUDE.md § "Fidelity is the job": `dup` / `initialize_copy` through `rbObjDup` and the `initializeCopy` hook, `inspect` matching Ruby's string.
- No row is added to a `call-mismatches-exclude` baseline.
