---
title: "io-waits-are-interruptible-blocking-regions"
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

`Thread#raise` and `Thread#kill` interrupt a ruby-compat thread only while it waits inside `Thread.blockingRegion` (`packages/ruby-compat/lib/thread.ts:481`). `sleep`, `Queue`, `Mutex`, `ConditionVariable` and `Monitor` waits go through it. Socket, pipe and HTTP waits await a bare promise instead:

- `packages/ruby-compat/lib/socket.ts:124`, `:169`, `:245`
- `packages/ruby-compat/lib/io.ts:2179`, `:2219`, `:2234`
- `packages/ruby-compat/lib/http-adapter.ts:199`, `:260`, `:330`

MRI makes each of these a blocking region: `rb_thread_io_blocking_call` (`vendor/ruby/v3.3.11/thread.c:1749`) and `rb_thread_wait_for_single_fd` (`:4332`).

Found while porting rack-timeout. `Rack::Timeout` raises `RequestTimeoutException` into the request's thread (`vendor/rack-timeout/v0.7.0/lib/rack/timeout/core.rb:150`). A request blocked on a socket or an HTTP call is not cut short in trails: the exception stays pending until the wait ends, and is raised at the thread's next interrupt check, the next Active Record query (`packages/activerecord/lib/connection-adapters/abstract-adapter.ts:1842`) or the app's return (`vmLeave` in `thread.ts`). In Ruby the read raises at once.

## Acceptance criteria

- A thread waiting on a socket read, a pipe read or a `Net::HTTP` response is interrupted at once by `Thread#raise` and `Thread#kill`, and its `finally` blocks run.
- An interrupted wait leaves no queued waiter that consumes later data, and no listener on the handle.
- A trails test shows `Rack::Timeout` ending a request that is blocked on a socket read before the peer answers.
