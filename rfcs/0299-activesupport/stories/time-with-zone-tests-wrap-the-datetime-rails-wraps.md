---
title: "time-with-zone tests pass the DateTime and Time operands Rails passes"
status: draft
updated: 2026-12-30
rfc: "0299-activesupport"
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

Review of trails#12048 found that the ported "compare with datetime" test passed JS `Date`s, which hid that `TimeWithZone#compareTo(DateTime)` answered `null`. That test and "compare with time" were fixed there. Other tests in `packages/activesupport/test/core-ext/time-with-zone.test.ts` still build their operands with `instantFromDate(new Date(Date.UTC(...)))` where Rails (`activesupport/test/core_ext/time_with_zone_test.rb`) passes a `DateTime` or a `Time`, so the case in the test's name is not exercised:

- "to i with wrapped datetime" (`time-with-zone.test.ts:1121`): Rails wraps `DateTime.civil(2000, 1, 1, 0)` (`time_with_zone_test.rb:528`).
- "usec returns 0 when datetime is wrapped" (`:1222`), "usec returns sec fraction when datetime is wrapped" (`:1227`), "nsec returns sec fraction when datetime is wrapped" (`:1235`): Rails wraps `DateTime.civil(2000)` and `DateTime.civil(2000, 1, 1, 0, 0, Rational(1, 2))` (`:662`, `:667`, `:672`).
- "time at" (`:1126`): checks `twz.toI()` and never calls `Time.at`. Rails asserts `Time.at(time)` equals `time` (`:540`).
- "compare with time with zone" (`:388`), "before" (`:493`), "after" (`:515`), "to r" (`:1588`), "formatted offset" (`:183`), "dst?" (`:190`) and "zone" (`:197`): Rails passes `Time.utc(...)` (`:84`, `:89`, `:94`, `:535`).

## Acceptance criteria

- Each test listed uses the receiver and operands of the Rails test, with its name unchanged.
- "time at" asserts `Time.at(time)` against `time`.
- A failure the real operands expose is fixed in `time-with-zone.ts` or `packages/date/lib/time.ts`, not worked around in the test.
