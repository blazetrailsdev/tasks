---
title: "Drop ConnectionLeasingQueue#internalPoll's promise arm once Queue#poll settles on one shape"
status: blocked
updated: 2026-09-29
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
blocked-by: "RFC 0152 Open question 2 answered no: AC bullet 1 keeps poll() synchronous for acquireConnectionSync (connection-pool.ts:526,531) while poll(timeout) returns a promise; one conn.lease() site covering a sync value and a promise needs a then/probe or an await, and await makes poll() async. A single-arm internalPoll exists only once acquireConnectionSync retires, i.e. after sync-acquire-cannot-complete-reap-before-retry. Measured on trails#8016."
closed-reason: null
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
