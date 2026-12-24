---
title: "ruby-compat-thread-stop-and-mutex-wait-status"
status: draft
updated: 2026-12-24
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

Ruby core `Thread#stop?` (`vendor/ruby/v3.3.11/thread.c:3378`) is not ported, and a thread waiting on a
`Mutex` keeps `status === "run"`: `Mutex#lock` and `Mutex#synchronize`
(`packages/ruby-compat/lib/mutex.ts`) await their predecessor directly instead of going through
`Thread.blockingRegion`, where `do_mutex_lock` sets `THREAD_STOPPED_FOREVER`
(`vendor/ruby/v3.3.11/thread_sync.c:396`).

`test_thread_safe` (`vendor/ruby/v3.3.11/test/test_pstore.rb:115`) polls `sleep 0.1 until cur.stop?` while
`cur` waits on the store's mutex. `packages/ruby-compat/test/pstore.test.ts` sleeps once instead, because
the poll would never end.

## Acceptance criteria

- `Thread#isStop` is ported from `thread.c:3378`.
- A thread waiting in `Mutex#lock` or a contended `Mutex#synchronize` has status `"sleep"`, and `"run"` once it holds the mutex.
- The "thread safe" test in `pstore.test.ts` polls `cur.isStop()` as upstream does.
