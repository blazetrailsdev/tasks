---
title: "Fallback async context: Queue#pop / Mutex#lock waits release queued child turns, as join does"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11227
claim: "2026-12-07T14:24:22Z"
assignee: "fallback-turn-blocking-waits-release-children"
blocked-by: null
closed-reason: null
---

## Context

trails#11209 added `AsyncContextAdapter.blocking` (`packages/ruby-compat/lib/async-context-adapter.ts`). In the browser fallback, while a turn waits in `Thread#join` / `Thread#value` (`packages/ruby-compat/lib/thread.ts`), its queued child turns may start. MRI releases the GVL on every blocking wait, not only on `join`: `Queue#pop` (`vendor/ruby/v3.3.11/thread_sync.c`, `queue_do_pop`), `Mutex#lock` (`thread_sync.c`, `do_mutex_lock`) and `ConditionVariable#wait` all sleep through `rb_thread_sleep_deadly_allow_spurious_wakeup` / `sleep_forever`. In the fallback, a turn that waits on `Queue#pop` (`packages/ruby-compat/lib/queue.ts`), `Mutex#lock` (`mutex.ts`) or a `Monitor` (`monitor.ts`) for a value that a child turn queued behind it will produce still hangs silently.

## Acceptance criteria

- [ ] The async wait paths of `Queue#pop`, `Mutex#lock` and `Monitor`'s wait go through `getAsyncContext().blocking`, as `Thread#join` does.
- [ ] A ruby-compat test under `asyncContextAdapterConfig.adapter = "fallback"` pins this for each path: a turn pops from a queue that a queued child turn pushes to.
