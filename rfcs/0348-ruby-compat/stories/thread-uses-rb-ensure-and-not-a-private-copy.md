---
title: "Thread uses rbEnsure and not a private copy"
status: draft
updated: 2026-12-24
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`_ensure` in `packages/ruby-compat/lib/thread.ts` (read by `runBody` and
`Thread.handleInterrupt`) is a second copy of `rbEnsure`
(`packages/ruby-compat/lib/ensure.ts:16`), the port of `rb_ensure`
(`vendor/ruby/v3.3.11/eval.c:995`). trails#11793 added it for two reasons:

- Importing `./ensure.js` from `thread.ts` takes the boot-graph marks `/range`,
  `/rb-equal` and `/hash` from 82 to 83 (`scripts/boot-graph/baseline.json`,
  `rubyCompatMarks`), which only shrink.
- `rbEnsure` settles an async block with `.finally(eProc)`, which takes more
  microtasks than `.then(leave, fail)`. That made "re-runs the query for a later
  reader when the foreground load rejected"
  (`packages/activerecord/test/cases/relation-load-async.trails.test.ts:248`)
  read stale state. The race itself is
  `load-async-null-executor-arm-floats-its-load-under-the-adapter-lock`.

Converged shape: one `rbEnsure`, settling through `.then(leave, fail)` and still
waiting on an `eProc` that returns a promise, imported by `thread.ts`. Another
module has to leave the `/range` closure first so that the marks do not rise.

## Acceptance criteria

- `thread.ts` has no `_ensure`; `runBody` and `Thread.handleInterrupt` call `rbEnsure`.
- `pnpm tsx scripts/boot-graph/measure.mts` passes with no mark raised.
- The `relation-load-async.trails.test.ts` test above passes.
