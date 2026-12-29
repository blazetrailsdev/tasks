---
title: "serverVersion takes the adapter lock, where Rails takes the pool's own monitor"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps:
  - design-a-per-flow-connection-lease
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: "2026-09-26T00:17:11Z"
assignee: "server-version-barrier-takes-the-connection-lock-first"
blocked-by: null
closed-reason: "PERMANENT: Operator ruling 2026-12-28. The per-flow lease design is accepted, so the lock order in PoolConfig#serverVersion and the isMonOwned bypass in NullPool#serverVersion are permanent. Recorded in packages/activerecord/CLAUDE.md, 'The adapter lock defaults to a monitor, not NullLock', and docs/infrastructure/per-flow-connection-lease.md. Merged in trails#11996."
---

## Context

`PoolConfig#server_version` (`activerecord/lib/active_record/connection_adapters/pool_config.rb:39-40`)
and `NullPool#server_version` (`abstract/connection_pool.rb:30-31`) are:

```ruby
@server_version || synchronize { @server_version ||= connection.get_database_version }
```

trails differs in both. `PoolConfig#serverVersion` takes only the adapter lock, `connection.lock.synchronize`
(`packages/activerecord/lib/connection-adapters/pool-config.ts:44-51`). `NullPool#serverVersion` takes its mutex
behind an `isMonOwned` bypass (`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:78-92`).

Rails' lock order deadlocks here (trails#7592). Flow A holds the barrier and awaits the probe, which takes the
adapter lock in `withRawConnection` (`abstract-adapter.ts:1811`). Flow B holds that lock and waits for the
barrier. Ruby never builds the cycle, because a connection is leased to one thread.

`design-a-per-flow-connection-lease` looked at giving trails such a lease (trails
`docs/infrastructure/per-flow-connection-lease.md`). It found that a lease keyed on an async-context scope
separates flows that enter `with_connection` separately, but not sibling promises started under one open lease,
and two siblings on one adapter are enough for the deadlock. So Rails' order is unreachable, for the reason
`packages/activerecord/CLAUDE.md` § "The adapter lock defaults to a monitor, not `NullLock`" gives.

The story waits for the operator to rule on that document.

## Acceptance criteria

- [ ] If the operator rules the lock order permanent: the ruling is recorded in that CLAUDE.md section, and this
      story closes with a reason that starts `PERMANENT:`.
- [ ] If the operator rules otherwise: this story is re-cut against that ruling.
