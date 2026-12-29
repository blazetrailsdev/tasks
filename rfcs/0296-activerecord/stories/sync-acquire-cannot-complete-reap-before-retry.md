---
title: "acquireConnectionSync fires reap() fire-and-forget and cannot await its checkin/remove tail"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: "2026-09-23T20:53:28Z"
assignee: "connection-leasing-queue-internal-poll-carries-a-promise-arm"
blocked-by: null
closed-reason: "PERMANENT: Operator ruling 2026-12-28. Synchronous leases stay, so acquireConnectionSync cannot wait for reap. Recorded in packages/activerecord/CLAUDE.md, 'Schema reflection peeks at a warm cache', under 'Synchronous leases'. Merged in trails#11996."
---

## Context

Found while porting `ConnectionPool#reap` (story `port-connection-pool-reap-body`,
PR trails#7860).

Rails' `acquire_connection`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool.rb:1163-1181`)
calls `reap` synchronously and only retries afterward — `reap` has completed,
including its `conn.reset!` + `checkin` / `remove` tail, before the retry poll
runs. trails' `acquireConnectionSync`
(`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:1027`)
is `@noRailsEquivalent PERMANENT` — it exists only because JS has no
synchronous `await`, so a caller of the async `checkout` can't get a
connection back synchronously. It fires `reap()` fire-and-forget
(`void this.reap().catch(...)`) and immediately retries the poll: `reap()`'s
checkin-or-remove tail (`active()`/`resetBang()`, both async) cannot complete
before that retry, so a full pool whose only capacity is a dead owner's
connection cannot recover through this path before its `ConnectionTimeoutError`.

## Converged shape

RFC `0152-pool-checkout-async-convergence` already covers this exact method by
name (`README.md`, "The synchronous exclusive-access acquire" /
Non-goals): it keeps `acquireConnectionSync` as the sync scope backing
`withConnectionSync`, whose callers are the ratified sync `arel`/`to_sql` path
(CLAUDE.md § "`Relation` is evaluated by an async query"). The convergence is
not "make `acquireConnectionSync` await `reap()`" — that is not achievable in
JS without a blocking primitive this repo does not have — it is retiring the
sync seam itself wherever Rails is only synchronous because Ruby's I/O is, per
that RFC's Design §1–§3 and its rollout stories
(`converge-sync-connection-lease-per-checkout-verify`,
`connection-leasing-queue-internal-poll-carries-a-promise-arm`).

## Acceptance criteria

- Either `acquireConnectionSync`'s only remaining caller (`withConnectionSync`)
  moves onto the async `checkout` path per RFC 0152's design, retiring this
  method entirely, or the RFC's Non-goals are revisited to explicitly own this
  gap with a `@noRailsEquivalent PERMANENT` receipt citing RFC 0152 directly
  at `connection-pool.ts:1027`.
- No change makes `acquireConnectionSync` itself await anything — that
  contradicts its reason for existing.
