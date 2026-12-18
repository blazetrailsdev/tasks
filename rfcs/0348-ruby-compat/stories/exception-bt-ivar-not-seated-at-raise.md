---
title: "Exception's bt ivar is never seated at raise, so Marshal drops the backtrace"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: marshal-of-exception edge with no caller"
---

## Context

trails#10942 moved ruby-compat's exception state into hidden ivars, as MRI's
`exc_init` (`vendor/ruby/v3.3.11/error.c:1402-1408`) has it. `bt` starts `nil`
and stays `nil`: MRI seats it at raise (`setup_exception`, `vendor/ruby/v3.3.11/eval.c`),
but a JS `throw` runs no hook, so the hidden `bt` ivar is written only by
`excSetBacktrace` (`packages/ruby-compat/lib/backtrace-location.ts`), and
`excBacktrace` derives frames from `Error#stack` instead of reading `bt`.
A `Marshal.dump` of a thrown exception therefore writes `bt0` where MRI writes
the frame array, and a loaded one answers `backtrace` as `nil`.

Unported because of it: `test_marshal_exception` and `test_marshal_nameerror`
(`vendor/ruby/v3.3.11/test/ruby/test_marshal.rb:880-904`), which assert
`e.backtrace == e2.backtrace` after a round trip.

## Acceptance criteria

- `excBacktrace` reads the hidden `bt` ivar as `exc_backtrace` does, and `bt` is
  seated from the stack where trails can observe a raise (or the stack-derived
  frames are what `Marshal` writes as `bt`), so a round-tripped exception keeps
  its backtrace.
- `test_marshal_exception` / `test_marshal_nameerror` ported into
  `packages/ruby-compat/test/marshal.trails.test.ts` (or marked permanent by
  operator ruling).
