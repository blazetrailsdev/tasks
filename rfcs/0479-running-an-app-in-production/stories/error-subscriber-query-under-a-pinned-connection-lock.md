---
title: "An async error subscriber can query while its caller holds a pinned connection's lock"
status: ready
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12195, where `ErrorReporter#report` began to await an
async subscriber.

The `:report` database-warnings action reports inside the connection's lock:
`with_raw_connection` runs `handle_warnings`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/database_statements.rb:576`),
which calls `Rails.error.report(warning, handled: true)`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record.rb:250-251`). In Rails a
subscriber that writes to the database there re-enters the lock, because
`ThreadMonitor` is owned by `Thread.current`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/concurrency/thread_monitor.rb:28-50`).

In trails `ThreadMonitor` is owned by the Fiber, by operator ruling
(`packages/activesupport/CLAUDE.md`, "A thread-owned lock is owned by the
Fiber"), and `ExecutionWrapper.wrap` runs its block on a new Fiber
(`packages/activesupport/lib/execution-wrapper.ts`). So when no execution is
active, a subscriber that wraps its write in the executor waits for a lock its
own caller holds, and the caller now waits for the subscriber.

Status of the evidence: the reviewer reproduced the hang in isolation, by
holding a `ThreadMonitor`, awaiting `report`, and calling
`ExecutionWrapper.wrap(() => lock.synchronize(...))` in the subscriber. The same
probe finishes without `wrap`, and on a plain `Monitor`, the adapter's default
lock. It has NOT been reproduced on a real adapter. By reading, the only path is
a connection pinned with `lock_thread`
(`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts`,
`pinConnectionBang`; `connection_pool.rb:368-378`), which is how transactional
tests pin one.

Converged shape: as in Rails, the subscriber's query finishes while its caller
holds the lock. The Fiber ownership ruling stays; this story does not reopen it.

## Acceptance criteria

- [ ] A test pins a connection with its lock thread, sets the warnings action to
      `:report`, and registers an async subscriber that runs a query inside
      `ExecutionWrapper.wrap`, on PostgreSQL or MariaDB. It records whether the
      hang happens on a real adapter.
- [ ] If it hangs, the query completes as it does in Rails, without changing who
      owns a `ThreadMonitor`. If it does not hang, the story closes as
      `FALSIFIED:` with the test result.
- [ ] `report` is still awaited by `handleWarnings`; no promise is dropped.
