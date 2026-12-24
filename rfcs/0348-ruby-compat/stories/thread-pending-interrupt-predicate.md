---
title: "Port Thread.pending_interrupt? and Thread#pending_interrupt?"
status: draft
updated: 2026-12-24
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/thread.ts` has no `Thread.pending_interrupt?` or
`Thread#pending_interrupt?`. Ruby defines both
(`vendor/ruby/v3.3.11/thread.c:5396-5397`; bodies `rb_thread_pending_interrupt_p`
`:2299` and `rb_thread_s_pending_interrupt_p` `:2379`). Since trails#11793 a
masked interrupt is held, so there is state for them to answer from.

Held interrupts sit in `_pendingInterruptQueue`, keyed by the thread, by a
`Timeout` body, or by the mask stack of the async context that raised one.

Converged shape: `Thread#isPendingInterrupt(err?)`, and a static of the same name
that calls it on the current thread. With no argument it answers whether the
queue is non-empty; with a class or module, whether a queued interrupt is one; an
argument that is neither raises `TypeError`, "class or module required for
rescue clause". The static reads the queues `_executeInterrupts` walks, so
another async context's held raise is not reported.

## Acceptance criteria

- Both methods are ported with their MRI citations.
- Tests cover an empty queue, a held `raise` under a `never` mask, a class that
  does and does not match, the `TypeError`, and a sibling async context.
