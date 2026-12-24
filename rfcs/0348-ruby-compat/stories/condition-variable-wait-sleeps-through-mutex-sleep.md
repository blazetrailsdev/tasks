---
title: "ConditionVariable#wait sleeps through Mutex#sleep, as rb_condvar_wait does"
status: draft
updated: 2026-12-24
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rb_condvar_wait` (`vendor/ruby/v3.3.11/thread_sync.c:1580-1598`) adds the waiter
to `waitq`, then `do_sleep` (`:1561-1566`) sends `mutex.sleep(timeout)`, with
`delete_from_waitq` as its ensure. The sleep itself is `rb_mutex_sleep`
(`thread_sync.c`, above `:650`).

`packages/ruby-compat/lib/mutex.ts:253` `ConditionVariable#wait` open-codes the
unlock, timer, relock and elapsed-seconds arithmetic. trails#11787 added
`Mutex#sleep` (`mutex.ts:142`) as a port of `rb_mutex_sleep`, so `wait` now
duplicates it and lacks two of its steps:

- a negative `timeout` raises `ArgumentError: time interval must not be negative`
  while the mutex is still held; `wait` accepts it;
- `RUBY_VM_CHECK_INTS_BLOCKING` runs after the relock, so a `Thread#raise` that
  arrives while a signalled waiter waits for the mutex is raised from `wait`;
  here `wait` returns normally and the interrupt stays pending.

Ruby 3.3 was run to confirm both: `cv.wait(m, -1)` raises that `ArgumentError`,
and the late `t.raise("intr")` surfaces from `wait` as `RuntimeError: intr`.
Because the wait does not go through `sleepHrtime`, `Thread#wakeup` does not end
it either, as it does in MRI.

## Acceptance criteria

- `ConditionVariable#wait` queues the waiter, calls `mutex.sleep(timeout)`, and
  removes the waiter in a `finally`, as `rb_condvar_wait` does. `signal` and
  `broadcast` wake the waiting thread.
- A wait inside `mutex.synchronize` still keeps that block's hold.
- Tests in `packages/ruby-compat/test/mutex.trails.test.ts` cover the negative
  timeout, an interrupt during the relock, and `Thread#wakeup`, and each fails on
  the current code.
