---
title: "ConnectionPool#with makes fewer async context switches"
status: in-progress
updated: 2026-12-29
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: ["connection-pool", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12004
claim: "2026-12-29T01:11:46Z"
assignee: "connection-pool-with-copies-the-async-context-less"
blocked-by: null
closed-reason: null
---

## Context

**The PR for this story goes in the trails repository, not the Sidekiq one.** It is filed here
because the Sidekiq profile found it (operator, 2026-12-28).

A profile of `bin/sidekiqload.js` at sidekiq `ef8d292` with trails 0.1.0-alpha0.19 (c7i.4xlarge,
200,000 no-op jobs, 10 threads) puts 16% of the drain's busy main-thread time in Node's async
context code, 6.7 of 40.6 µs per job. 5.8 µs of that is the `AsyncContextFrame` constructor.

Node 26.13 implements `AsyncLocalStorage#run` as two `enterWith` calls, one to enter and one to
restore. Each copies the `Map` of every live store. A no-op job makes 8 `run` calls, so 16 copies:

| Runs per job | Source                                                                                          |
| -----------: | ----------------------------------------------------------------------------------------------- |
|            1 | `_fork`, `packages/connection-pool/lib/connection-pool.ts:62`, called from `with` (`:148`)      |
|            2 | `Thread.handleInterrupt` in `with`, `connection-pool.ts:149` and `:152`                         |
|            2 | `Mutex#synchronize` under `TimedStack#pop` and `#push`, `packages/ruby-compat/lib/mutex.ts:223` |
|            1 | `kernelCatch` in redis-client's `blockingCall`, `packages/ruby-compat/lib/kernel-catch.ts:174`  |
|            2 | `Thread.handleInterrupt` around the job itself, `packages/ruby-compat/lib/thread.ts:339`        |

The first five are one pool checkout and checkin, made for a single `BRPOP`. `thread.ts` has a
further 5.6 µs per job of self time, mostly in `handleInterrupt`.

trails#10093 and trails#11177 removed the same copy from `catch`.

The 16% is a ceiling, not a forecast: nothing has been prototyped.

## Acceptance criteria

- [ ] `ConnectionPool#with`, with an uncontended pool, makes at most 2 `AsyncLocalStorage#run` calls, down from 5. If isolation or interrupt behaviour rules that out, the PR says which test shows it and gives the lowest count reached.
- [ ] Interrupts raised during checkout, in the block and during checkin are deferred or delivered as before, and two concurrent bodies of one thread do not see each other's masks, connection or mutex ownership. Tests in trails cover each.
- [ ] The PR states `run` calls and CPU per `with` call, before and after, from a script that contains no Sidekiq code.
- [ ] No Sidekiq code or fixture enters trails.

## Notes

An async block captures its context at its first `await`, so a store cannot be entered lazily after
the block returns a promise. See the notes of `callbacks-terminator-catch-without-context-copy`.

The benchmark effect can only be measured in the Sidekiq repository after a trails release, with
`COUNT=100 ROUNDS=7 pnpm bench` on a quiet machine.
