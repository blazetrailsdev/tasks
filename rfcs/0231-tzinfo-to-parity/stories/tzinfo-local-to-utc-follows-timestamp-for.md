---
title: "tzinfo-local-to-utc-follows-timestamp-for"
status: done
updated: 2026-12-04
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11095
claim: "2026-12-04T15:46:26Z"
assignee: "tzinfo-local-to-utc-follows-timestamp-for"
blocked-by: null
closed-reason: null
---

## Context

Rails' `Timezone#local_to_utc` (`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb:645-657`) is `Timestamp.for(local_time, :ignore) { |ts| period = period_for_local(ts, dst) { |periods| yield periods }; ts.add_and_set_utc_offset(-period.observed_utc_offset, :utc) }`. It takes a block and returns the same type it was given: Time, DateTime, Timestamp or a time-like.

trails' `Timezone#localToUtc` (`packages/tzinfo/lib/timezone.ts`) takes no block. It accepts Temporal inputs, converts everything to `Time`, and always returns a `Time`. Because of that, `tc_timezone.rb`'s `test_local_to_utc_default_dst_set_true` / `_false` (`:962`, `:987`) cannot be ported: their DateTime/Timestamp/time-like arms assert the output class, and the last assertion passes a block. trails#11075 ported `Timezone.defaultDst` and its `period_for_local` default tests (`:507`, `:530`).

Callers outside tzinfo depend on the current shape: `activesupport/lib/values/time-zone.ts:539`, `activerecord/lib/attribute-methods/time-zone-conversion.ts:97`, `date/lib/time.ts:1545` and `et-orbi/lib/make.ts:52`, `lib/time.ts:117`.

## Acceptance criteria

- [ ] `localToUtc(localTime, dst = Timezone.defaultDst, block)` mirrors `timezone.rb:645-657`: `Timestamp.for(localTime, "ignore", ...)`, forwards the block to `periodForLocal`, and returns `addAndSetUtcOffset(-period.observedUtcOffset, "utc")` in the input's type.
- [ ] Callers that pass Temporal values convert them at their own call sites.
- [ ] `tc_timezone.rb`'s `local_to_utc` tests, including `test_local_to_utc_default_dst_set_true` / `_false`, are ported in `packages/tzinfo/test/timezone.test.ts`.
