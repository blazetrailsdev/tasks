---
title: "Drop ConnectionLeasingQueue#internalPoll's promise arm once Queue#poll settles on one shape"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps:
  - sync-acquire-cannot-complete-reap-before-retry
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-09-23T20:53:28Z"
assignee: "connection-leasing-queue-internal-poll-carries-a-promise-arm"
blocked-by: null
closed-reason: "PERMANENT: Operator ruling 2026-12-28. Synchronous leases stay, so poll() answers a connection and poll(timeout) a promise, and internalPoll keeps its promise arm. Recorded in packages/activerecord/CLAUDE.md, 'Schema reflection peeks at a warm cache', under 'Synchronous leases'. Merged in trails#11996."
---

## Context

RFC 0152 (`0152-pool-checkout-async-convergence`, Seam inventory §3 and Design §3) designed this seam. It is
closed, and this story stays here. The promise arm is forced by the async
`waitPoll` (`queue.ts:208`), not by the adapter lock.

Rails' `ConnectionLeasingQueue#internal_poll` is three lines
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool/queue.rb:215-219`):

```ruby
def internal_poll(timeout)
  conn = super
  conn.lease if conn
  conn
end
```

`packages/activerecord/lib/connection-adapters/abstract/connection-pool/queue.ts:237-250`
carries a second arm Rails does not have, because `super.internalPoll` can
answer a promise where Ruby's blocking `wait_poll` answers the connection
itself:

```ts
const conn = super.internalPoll(timeout);
if (conn && typeof (conn as { then?: unknown }).then === "function") {
  return (conn as Promise<DatabaseAdapter>).then((conn) => {
    conn.lease();
    return conn;
  });
}
if (conn) (conn as DatabaseAdapter).lease();
return conn;
```

PR #7276 (`retire-queue-invented-lease-and-reject-surface`) removed this file's
other four invented names — `rejectAll` and the `leaseTo`/`unlease`/`leasedTo`
side table — and converged the lease onto the connection as `queue.rb:217`
does, but left the promise arm: it is forced by `Queue#poll`'s
`Promise<DatabaseAdapter> | DatabaseAdapter | undefined` return, not by
anything local, so it converges with the pool's sync/async surface rather than
on its own.

A single-arm `internalPoll` exists only once `acquireConnectionSync` retires, so this story waits on
`sync-acquire-cannot-complete-reap-before-retry`.

## Acceptance criteria

- `poll()` and `poll(timeout)` settle on one shape once no synchronous caller is left.
- `internalPoll` has one `conn.lease()` call site, no `then` branch and no
  `typeof ... === "function"` probe. Its shape is Rails' three lines.
- The `as` casts the probe forces in `queue.ts`, and the pool's no-timeout
  `poll()` casts (`connection-pool.ts`), go with it.
- Connection-pool and queue suites green on all three adapters.
