---
title: "DataTimezone, LinkedTimezone and TimezoneProxy accept DateTime and Timestamp in period_for and transitions_up_to"
status: in-progress
updated: 2026-12-22
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11717
claim: "2026-12-22T17:44:37Z"
assignee: "tzinfo-timezone-reads-the-data-source"
blocked-by: null
closed-reason: null
---

## Context

tzinfo's `period_for` and `transitions_up_to` take a `Time`, `DateTime` or
`Timestamp` on every subclass: each passes the value to `Timestamp.for`
(`vendor/tzinfo/v2.0.6/lib/tzinfo/data_timezone.rb`) or delegates it
(`linked_timezone.rb`, `timezone_proxy.rb`).

`Timezone` in `packages/tzinfo/lib/timezone.ts` declares
`Time | DateTime | Timestamp`, but the overrides narrow it to `Time`:

- `packages/tzinfo/lib/data-timezone.ts:10,26`
- `packages/tzinfo/lib/linked-timezone.ts:18,26`
- `packages/tzinfo/lib/timezone-proxy.ts:24,32`

A call typed as `TimezoneProxy` (what `Timezone.getProxy` returns) or
`LinkedTimezone` therefore rejects a `DateTime` or `Timestamp` Ruby accepts,
though the bodies handle all three. Found while porting `to_local`, which passes
a `Timestamp` to `periodFor` (trails#11704).

## Acceptance criteria

- [ ] The six overrides declare the parameter types `Timezone` declares.
- [ ] The `as Time` casts in `packages/tzinfo/test` that existed only for these
      overrides are removed.
