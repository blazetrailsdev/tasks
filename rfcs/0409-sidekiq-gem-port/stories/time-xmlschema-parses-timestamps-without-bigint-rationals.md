---
title: "Time.xmlschema parses ordinary timestamps without repeated Rational arithmetic"
status: in-progress
updated: 2026-12-29
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: ["date", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12014
claim: "2026-12-29T11:15:08Z"
assignee: "time-xmlschema-parses-timestamps-without-bigint-rationals"
blocked-by: null
closed-reason: null
---

## Context

**The PR for this story goes in the trails repository, not the Sidekiq one.** It is filed here
because the Sidekiq profile found it (operator, 2026-12-28).

`ActiveJob::Core#deserialize_time` parses `enqueued_at` and `scheduled_at` with `Time.iso8601`
(`packages/activejob/lib/core.ts:265`), which is `Time.xmlschema`
(`packages/date/lib/time.ts:1436`, porting `vendor/ruby/v3.3.11/lib/time.rb:620-653`).

In a profile of 100,000 no-op Active Job jobs (sidekiq `ef8d292`, trails 0.1.0-alpha0.19,
c7i.4xlarge), `deserializeTime` takes 7.7 of 89.5 µs per job, 8.6%. The largest parts by self time:

| µs per job | Function                                                         |
| ---------: | ---------------------------------------------------------------- |
|       1.37 | `iGcd`, `packages/ruby-compat/lib/rational.ts`                   |
|       1.15 | `Time.xmlschema` itself                                          |
|       0.65 | the `Time` constructor                                           |
|       0.63 | `Time.now`                                                       |
|       0.89 | `Rational`'s constructor, `div`, `mul`, `add` and `quo` together |

The fraction becomes a BigInt `Rational` and is reduced several times on the way to nanoseconds,
although a timestamp with nine or fewer fractional digits is a whole number of nanoseconds.

## Acceptance criteria

- [ ] Parsing a timestamp with nine or fewer fractional digits, such as `2026-12-28T03:45:33.123456789Z`, takes at most half the CPU it does now. The PR states ns per call before and after.
- [ ] Results are unchanged for: no fraction, 1 to 9 digits, more than 9 digits, `Z`, a numeric offset, `-00:00`, no zone, and years before 1970. Tests compare `toI`, `nsec`, `subsec`, `utcOffset` and `isUtc`.
- [ ] A fraction finer than a nanosecond keeps its exact `subsec`, as in Ruby.
- [ ] `Time.xmlschema` keeps the branches of `time.rb`. A shortcut belongs in the `Rational` or `Time` internals beneath it, or carries a `@perf` tag with its measured gain.
