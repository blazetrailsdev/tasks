---
title: "Date#plus/minus declare the Duration arm (TS2394 against @blazetrails/date)"
status: done
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: 60
pr: trails#11417
claim: "2026-12-13T23:26:08Z"
assignee: "activesupport-time-to-datetime-start-and-to-time"
blocked-by: null
closed-reason: null
---

## Context

Rails `Date#+`/`#-` take a Duration (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/date/calculations.rb`, `plus_with_duration`/`minus_with_duration`, aliased over `+`/`-`). trails#11306 seats `plusWithDuration`/`minusWithDuration` over `RubyDate.prototype.plus`/`minus` at run time, but the type augmentation in `packages/activesupport/lib/core-ext/date/calculations.ts` cannot declare `plus(other: Duration)`: TS2394 against `@blazetrails/date`'s implementation signature. Callers holding a Duration get a type error though the runtime accepts it.

## Acceptance criteria

- `RubyDate#plus` / `#minus` accept a `Duration` at the type level (widen the date package's declared signature to an overload set with a structural duration-like arm, or equivalent), with no cast at call sites.
- A typed test calls `RubyDate.current().plus(Duration.days(1))` without a cast.
