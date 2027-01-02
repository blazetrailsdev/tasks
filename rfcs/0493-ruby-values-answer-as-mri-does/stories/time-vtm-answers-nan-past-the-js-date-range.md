---
title: "Time's fields are NaN past the JS Date range"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: dates-and-times
packages: ["date"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12215
claim: "2027-01-02T12:11:54Z"
assignee: "date-allocators-switch-on-argc-for-given-nil"
blocked-by: null
closed-reason: null
---

## Context

`localVtm` (`packages/date/lib/time.ts:404-410`) turns an epoch into fields through `new globalThis.Date(Number(ms))`, which holds nothing past ±8.64e15 ms (year 275760-09-13). Past that every field is `NaN` and nothing raises. trails#12078 dropped the year bounds from pg's `timegm`, so `PG::TextDecoder::TimestampUtc#decode("294276-12-31 00:00:00")`, inside PostgreSQL's timestamp range, now seats such a `Time` through `Time.timespecNew`. It raised `RangeError` before.

Checked on the built output against ruby 3.3.11, for epoch 9224317929600:

| Call                   | trails                          | ruby                        |
| ---------------------- | ------------------------------- | --------------------------- |
| `to_i`                 | 9224317929600                   | 9224317929600               |
| `year`, `yday`, `wday` | `NaN`                           | 294276, 366, 0              |
| `to_s`                 | `00NaN-NaN-NaN NaN:NaN:NaN UTC` | `294276-12-31 00:00:00 UTC` |
| `inspect`              | raises `FloatDomainError: NaN`  | `294276-12-31 00:00:00 UTC` |

`utcEpochNanoseconds` (`time.ts:412-414`) is the other direction and has the same limit: `Time.utc(294276, 12, 31)` raises a native `RangeError` (`BigInt(NaN)`).

MRI does both with Integer arithmetic: `gmtimew` -> `gmtimew_noleapsecond` (`vendor/ruby/v3.3.11/time.c:1328`) and `timegmw_noleapsecond` (`time.c:932`), which split the year into 400-year cycles with `divmodv`.

Neighbours, not duplicates: `time-holds-an-epoch-past-temporals-range` is `Temporal.Instant`'s limit in `Time.at`; `time-obj2vint-keeps-a-bignum-year` is the year argument's coercion.

## Acceptance criteria

- [ ] `localVtm` and `utcEpochNanoseconds` compute the fields and the epoch as `gmtimew_noleapsecond` and `timegmw_noleapsecond` do, not through a JS `Date`.
- [ ] A trails test pins `year`, `yday`, `wday`, `to_s` and `inspect` of `Time.timespecNew` at epoch 9224317929600, and `Time.utc(294276, 12, 31).to_i`, to the ruby values above.
- [ ] `PG::TextDecoder::TimestampUtc#decode("294276-12-31 00:00:00").to_s` is `294276-12-31 00:00:00 UTC`.
- [ ] A bench shows `Time#year` on a present-day value is no slower.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`Time.utc(294276, 12, 31).year` is 294276 in Ruby. trails raises a native `RangeError` about `NaN`.
