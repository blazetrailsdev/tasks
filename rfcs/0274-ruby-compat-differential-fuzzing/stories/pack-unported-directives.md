---
title: "pack-unported-directives"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11157
claim: "2026-12-05T12:24:21Z"
assignee: "live-include-module-sites-after-module-super-conversion"
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/array.ts` `pack` / `packUnpackInternal` port only part of `vendor/ruby/v3.3.11/pack.c`. `pack` and `unpack` both raise "unknown pack/unpack directive" for `c`, `s`, `V`, `w`, `B`, `b`, `i`, `j`, `d`, `f`, `e`, `g`, `G`, `F`, `D`, `P`, `p`, and also for `n` / `V` / `s` / `a` / `A` / `Z` on the unpack side. Ruby answers values for all of these. compat-fuzz `array-pack` (trails#11112) leaves those directives out.

## Acceptance criteria

- [ ] Port each missing directive's arm of `pack_pack` (`pack.c:211`) and `pack_unpack_internal` (`pack.c:936`), in MRI branch order.
- [ ] Add every directive to `fuzz/specs/array-pack.ts` and match 2,000 cases at seed 5.
