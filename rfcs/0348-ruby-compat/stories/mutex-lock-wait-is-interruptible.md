---
title: "mutex-lock-wait-is-interruptible"
status: draft
updated: 2027-01-01
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A thread waiting for a contended `Mutex` cannot be interrupted. `Mutex#lock`
(`packages/ruby-compat/lib/mutex.ts:118-124`) and the contended path of
`Mutex#synchronize` (`:282-291`) await the predecessor promise directly. trails#12187 made
them report `"sleep"`, but they are not inside `Thread.blockingRegion`, so `Thread#raise`
and `Thread#kill` do not wake them.

MRI's `rb_mutex_lock` is `do_mutex_lock(self, 1)`
(`vendor/ruby/v3.3.11/thread_sync.c:475-478`). After each wakeup it releases the mutex if
this fiber took it, runs `RUBY_VM_CHECK_INTS_BLOCKING`, then takes the mutex back
(`:422-432`).

Checked on both sides: a thread blocked in `m.lock`, then `t.raise("boom")`. In MRI 3.3.11
`t.join` raises `RuntimeError: boom`. In trails the thread is still waiting 500 ms later.
`io-waits-are-interruptible-blocking-regions` (RFC 0479) lists `Mutex` waits as already
interruptible; they are not.

## Acceptance criteria

- `Thread#raise` and `Thread#kill` on a thread waiting in `Mutex#lock` or a contended
  `Mutex#synchronize` raise from that wait, as `do_mutex_lock` with `interruptible_p` does.
- An interrupted waiter leaves the queue: it never holds the mutex, its `synchronize` block
  does not run, and the next waiter gets the lock in order.
- `Mutex#sleep` and `ConditionVariable#wait` take the mutex back before they raise, as
  `rb_mutex_sleep` does.
- The uncontended path is unchanged, and the `@perf 1.2x` receipt on `synchronize` holds.
- Tests in `packages/ruby-compat/test/mutex.trails.test.ts` cover raise, kill and the order
  of the next waiter, and fail without the change.
