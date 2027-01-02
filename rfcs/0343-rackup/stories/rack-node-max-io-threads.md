---
title: "Port Puma's max_io_threads and mark_as_io_bound"
status: draft
updated: 2027-01-02
rfc: "0343-rackup"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Puma lets an app mark the current request as IO bound, and then runs up to `max_io_threads` such threads on top of `max_threads`. The port has neither, and `_ThreadPool#stats` in `packages/rackup/lib/handler/node.ts` answers a constant `ioThreads: 0`.

In Puma (`vendor/puma/v8.0.2/lib/puma/`):

- `thread_pool.rb:28-52`: `ProcessorThread#mark_as_io_thread!` and `marked_as_io_thread?`.
- `thread_pool.rb:101`: `@max_io_threads`; `:151`: `io_threads` in `stats`.
- `thread_pool.rb:208-211`: what the worker loop does with a marked thread after its request.
- `thread_pool.rb:329-330`: the count of IO threads in the decision to spawn.
- `response.rb:75`: `env["puma.mark_as_io_bound"]`.
- `dsl.rb:613-619` and `configuration.rb:155`: the `max_io_threads` setting, default 0.

Found while porting `ThreadPool#stats` in trails#12210.

## Acceptance criteria

- [ ] `_ThreadPool` ports the marked-thread branches of the worker loop and of the spawn decision, method by method.
- [ ] The `maxIoThreads` DSL setting exists, with Puma's default, and reaches cluster workers.
- [ ] An app can mark its request as IO bound through the env, as in Puma.
- [ ] `stats` reports the real `ioThreads` count.
- [ ] Puma's tests for these are ported under their own names, where they exist at v8.0.2.
