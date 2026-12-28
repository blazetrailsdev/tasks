---
title: "Drop FutureResult's #scheduled stand-in for Thread.pass"
status: blocked
updated: 2026-09-22
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: "2026-09-22T16:05:43Z"
assignee: "converge-isolated-execution-state-tests-on-enumerator-next"
blocked-by: "trails#7970 ports @mutex/try_lock and deletes #executing; #scheduled remains because connection_pool.rb:698 Thread.pass cannot suspend select()'s synchronous caller in JS — notification forwarding fails without it"
closed-reason: null
---

## Context

`FutureResult` has a private `#scheduled` field that Rails does not have
(`packages/activerecord/lib/future-result.ts:138,187,232`). `executeOrSkip` stores its in-flight
`session.synchronize` promise there, and `executeOrWait` awaits it before it takes `#mutex`. The rest is
converged: `#mutex` is a ruby-compat `Mutex`, with `tryLock` in `executeOrSkip` and `synchronize` in
`executeOrWait`, as in Rails (`future_result.rb:100-122,146-161`; trails#7970).

The field stands in for the `Thread.pass` in `schedule_query`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool.rb:889-891`).
Without it, a fresh-lease checkout lets the foreground `result()` claim the query first, and
`LoadAsyncTest > notification forwarding` gets `payload.async == false`. `select()`'s caller is synchronous, so
`scheduleQuery` cannot suspend it the way `Thread.pass` does.

## Converged shape

The ordering is supplied where Rails supplies it: `scheduleQuery` yields, or the executor takes `#mutex` before
the foreground can. If neither can be written, the story stays blocked on that limit for the operator to rule on.

## Acceptance criteria

- [ ] `#scheduled` is gone, and `executeOrSkip` and `executeOrWait` have the Rails bodies.
- [ ] `LoadAsyncTest > notification forwarding` stays green on all adapters.
- [ ] `parity:api:calls` is not raised for `future-result.ts`.
