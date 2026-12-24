---
title: "Run the fugit tests in UTC: four modulo-week cases fail under EST"
status: draft
updated: 2026-12-24
rfc: "0312-fugit"
cluster: null
packages: ["fugit"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Four cases in `packages/fugit/test/cron.test.ts` fail when the machine's timezone is EST and pass with `TZ=UTC` (`pnpm vitest run packages/fugit/test/cron.test.ts -t "%"`):

- `:665` the gh-47 case ("does not break on …")
- `:1502` the `sun%2+1,wed%3+1` case ("… as Sun+Wed then 1w pause")
- `:1528` runs every fourth week on Tuesday
- `:1555` runs every fourth week and fourth week + 1 on Wednesday

The port is not at fault in the first case, the only one compared with Ruby. fugit 1.12.1 with et-orbi 1.4.0 answers the same as trails: `Fugit.parse("0 8 * * 1%2+2").next_time("2021-04-21 07:00:00")` is `2021-05-03 08:00:00 Z` under `TZ=UTC` and `2021-04-26 08:00:00 -0400` under `TZ=America/New_York`, while the spec expects 2021-05-03 (`vendor/fugit/v1.12.1/spec/cron_spec.rb:773-782`).

The likely reason: `EoTime#rday` floors the difference between noon today and noon on the reference day, divided by `DAY_S` (`vendor/et-orbi/v1.4.0/lib/et-orbi/time.rb:365-374`, `packages/et-orbi/lib/time.ts:391`). In daylight time that difference is an hour short of a whole number of days, so a Monday counts as the week before (`rweek` of 2021-05-03 is 122 in UTC and 121 in New York). The gem's specs assume a zone without that shift, and so do ours.

Found while running the BigDecimal consumers for trails#11797, which did not cause it.

## Acceptance criteria

- [ ] The fugit tests run in UTC whatever the machine's timezone is, set in the test setup or the `fugit` vitest project. `TZ=America/New_York pnpm vitest run packages/fugit/test/cron.test.ts` passes.
- [ ] The other three cases are run against the gem under `TZ=America/New_York`. Any that differs from the port is fixed in `packages/et-orbi` or `packages/fugit`.
- [ ] `EoTime#rday` keeps the gem's arithmetic, and no test is renamed or loosened.
