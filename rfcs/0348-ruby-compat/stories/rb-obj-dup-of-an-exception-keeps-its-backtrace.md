---
title: "ruby-compat: dup and clone of an exception keep its backtrace"
status: draft
updated: 2026-12-23
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

In MRI an exception's backtrace is the `bt` / `bt_locations` instance variables, so `dup` and `clone` copy it (`vendor/ruby/v3.3.11/object.c:591` `rb_obj_dup`; the ivars are read by `vendor/ruby/v3.3.11/error.c:1741` `exc_backtrace`). Checked on ruby 3.3.11: for a raised `e`, `e.dup.backtrace`, `e.clone.backtrace` and `e.dup.backtrace_locations` all answer the original frames.

In trails (measured on Node 26.13.0) `excBacktrace(rbObjDup(e))` and `excBacktrace(rbObjClone(e))` are both `null` for a raised error, and also for one whose backtrace was set with `excSetBacktrace`. Two causes:

- `rbObjDup` / `rbObjClone` (`packages/ruby-compat/lib/include.ts`) allocate with `rbObjAlloc` and copy the own descriptors. The copy's `stack` reads `undefined`.
- `excSetBacktrace`'s value lives in the module-private `setBacktraces` WeakMap (`packages/ruby-compat/lib/backtrace-location.ts`), which the copy does not carry.

`rbMakeException` (`packages/ruby-compat/lib/include.ts`, added in trails#11751) works around this: after dup'ing a frozen exception it calls `excSetBacktrace(mesg, bt)` itself, where `setup_exception` (`vendor/ruby/v3.3.11/eval.c:575-579`) only calls `rb_obj_dup`.

`include.ts` may import `backtrace-location.ts`, but not the reverse: that import breaks module load order with a TDZ error.

## Acceptance criteria

- [ ] `rbObjDup` and `rbObjClone` of an exception carry its backtrace: `excBacktrace` and `excBacktraceLocations` answer the original frames, both for a thrown error and for one set with `excSetBacktrace`.
- [ ] A copy of an exception with no backtrace still answers `null`.
- [ ] `rbMakeException` drops its own `excSetBacktrace` call, so its frozen arm is the bare dup, as in `setup_exception`.
- [ ] Tests cover dup and clone for each case and fail on the current code.
