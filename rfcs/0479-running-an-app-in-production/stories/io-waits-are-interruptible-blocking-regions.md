---
title: "Rack::Timeout cuts short a request that waits on a socket"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: process-lifecycle
packages: ["ruby-compat", "rack-timeout"]
deps: ["http-adapter-connect-timeout-misses-an-accepted-connection"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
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

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Partly done: `BasicSocket#waitReadable` and `#waitWritable` go through `Thread.blockingRegion` (`packages/ruby-compat/lib/socket.ts:232`, `:423`).

Left:

- `BasicSocket#readBlocking` (`socket.ts:176`);
- the pipe waits (`packages/ruby-compat/lib/io.ts:2179`, `:2219`, `:2234`);
- the HTTP adapter's waits (`packages/ruby-compat/lib/http-adapter.ts:236`, `:415`, `:441`).

Ran for the adapter's socket, which `TCPSocket.open` answers: 1 s after `Thread#raise`, a thread in `waitReadable` was still alive. A thread in `Kernel#sleep` had ended.

It follows `http-adapter-connect-timeout-misses-an-accepted-connection`, which rewrites the timer in `_nodeConnectSocket`, the function at `:441`.
