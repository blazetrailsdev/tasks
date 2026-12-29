---
title: "Mutex sleep and ConditionVariable wait tests fail when they cross a second boundary"
status: draft
updated: 2026-12-29
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two tests in trails' `packages/ruby-compat/test/mutex.trails.test.ts` fail when they cross a
whole-second boundary:

- `sleep gives the mutex up, keeps the synchronize hold and answers a wakeup` (`:203`) expects `woken 0` at `:219`.
- `a condition variable wait gives the mutex up and keeps the synchronize hold` expects `woken 0` at `:190`.

The first failed once with `woken 1` in a local run on a loaded machine while trails#12004 was in
progress, and passed on every later run. The second has not been seen to fail, but computes its answer the same way.

`Mutex#sleep` and `ConditionVariable#wait` (`packages/ruby-compat/lib/mutex.ts`) answer
`Math.floor(Date.now() / 1000)` after the sleep, minus the same before it. A sleep of a few
milliseconds that starts at x.999 therefore answers 1. MRI computes it from whole seconds too
(`rb_mutex_sleep`, `vendor/ruby/v3.3.11/thread_sync.c:625`), so the library is right and the tests are not.

## Acceptance criteria

- [ ] Both tests control the clock they read, or accept the answers a short sleep can give, so a second boundary cannot fail them.
- [ ] A test pins that a sleep across a second boundary answers 1.
- [ ] `packages/ruby-compat/lib/mutex.ts` does not change.
