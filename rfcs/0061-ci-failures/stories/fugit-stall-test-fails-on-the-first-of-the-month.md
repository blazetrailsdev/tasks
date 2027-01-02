---
title: "fugit-stall-test-fails-on-the-first-of-the-month"
status: done
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12190
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

`packages/fugit/test/cron.test.ts:820-832` ("#previous_time > (defective et-orbi) >
breaks if its loop stalls") failed in "Unit Tests (2)" on trails#12174, a
version-only release PR:
<https://github.com/blazetrailsdev/trails/actions/runs/53179877854/job/164713580459>

    AssertionError: expected function to throw an error, but it didn't

The test parses `* * 1 * *` and calls `c.previousTime()` from the current time.
On the 1st of a month the month, day, hour and minute already match, so the
cursor only has to step to reach second 0. `previousTime`
(`packages/fugit/lib/cron.ts:281`) starts at `from - 1s`, so when the test runs
at second 1 of a minute the cursor matches at once, the defective `inc` is never
called and nothing throws. Reproduced by pinning `from`: `2027-01-01 12:00:01`
fails, `12:00:00` and `12:00:30` pass. So it fails about 1 run in 60 on the 1st.

The spec has the same hole: `vendor/fugit/v1.12.1/spec/cron_spec.rb:988-993`.
The `#next_time` twin (`cron.test.ts:597`, `cron_spec.rb:677-682`) also reads the
current time; check whether it has the same hole at second 59.

## Acceptance criteria

- The `#previous_time` stall test passes whatever the date and second it runs at,
  with the 1st of a month at second 1 checked.
- The `#next_time` stall test is checked for the same hole and fixed if it has it.
- Test names are unchanged, and `packages/fugit/lib/cron.ts` is not changed to
  make the test pass.
