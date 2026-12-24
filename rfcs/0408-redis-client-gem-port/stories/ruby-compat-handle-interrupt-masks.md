---
title: "Thread.handleInterrupt honours its mask in checkInts and blockingRegion"
status: in-progress
updated: 2026-12-24
rfc: "0408-redis-client-gem-port"
cluster: sidekiq-prerequisites
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11793
claim: "2026-12-24T12:38:11Z"
assignee: "ruby-compat-handle-interrupt-masks"
blocked-by: null
closed-reason: null
---

## Context

`Thread.handleInterrupt` (packages/ruby-compat/lib/thread.ts, `rb_thread_s_handle_interrupt`, vendor/ruby/v3.3.11/thread.c:2230) runs its block with no mask. Since trails#11587, `Thread.checkInts` delivers a pending `Thread#raise` / `#kill` on every check. `Thread.blockingRegion` already did so when a thread blocks. MRI's check honours the mask stack: `threadptr_pending_interrupt_active_p` and `rb_threadptr_pending_interrupt_check_mask` (thread.c ~:1949-2000, :2448-2475) hold an interrupt while the innermost mask for its class is `:never`, or `:on_blocking` outside a blocking region. Rails code relying on that includes ActiveSupport::Concurrency and ConnectionPool's `Thread.handle_interrupt(Exception => :never)` around checkout and checkin.

## Acceptance criteria

- `handleInterrupt` pushes its mask for the current thread around the block, including an async block until it settles, and pops it after.
- `checkInts` and `blockingRegion` hold a pending interrupt whose class the innermost mask sets to `:never`. They deliver it under `:on_blocking` only from `blockingRegion`, and deliver it once the mask is popped, as `RUBY_VM_CHECK_INTS` after `rb_thread_s_handle_interrupt` does.
- A trails test covers each of `:never`, `:on_blocking` and `:immediate`, for both raise and kill.
