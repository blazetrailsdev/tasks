---
title: "Fallback async context: a turn that joins a queued pool task must not hang"
status: in-progress
updated: 2026-12-06
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 2
pr: trails#11209
claim: "2026-12-06T22:24:20Z"
assignee: "fallback-turn-join-deadlock"
blocked-by: null
closed-reason: null
---

## Context

trails#11188 made the browser fallback async context (`packages/ruby-compat/lib/async-context-adapter.ts`, `createFallbackAdapter`) run requests (browser-runtime `serially`, `packages/browser-runtime/lib/main.ts`) and `ThreadPoolExecutor` tasks (`packages/ruby-compat/lib/thread-pool-executor.ts`, `_runWorker`) as exclusive FIFO turns. A request that awaits a pool task, or a Thread's `join` / `value`, from inside its own turn now hangs silently, because the task's turn cannot start until the request's turn settles. In MRI the request thread blocks, and the pool thread runs anyway (`vendor/ruby/v3.3.11/thread.c`, `thread_join`).

## Acceptance criteria

- [ ] In the fallback, a `Thread#join` / `Thread#value` (or pool future wait) issued inside a turn, waiting on work queued behind that turn, does not hang silently. Either it runs the waited-on task's turn nested, or it raises `ThreadError` the way MRI's deadlock detection does ("No live threads left. Deadlock?", `thread.c` `rb_check_deadlock`).
- [ ] A ruby-compat test pins the behavior under `asyncContextAdapterConfig.adapter = "fallback"`.
