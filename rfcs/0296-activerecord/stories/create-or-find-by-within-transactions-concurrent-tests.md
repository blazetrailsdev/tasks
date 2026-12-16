---
title: "create-or-find-by-within-transactions-concurrent-tests"
status: in-progress
updated: 2026-12-16
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11505
claim: "2026-12-16T18:14:31Z"
assignee: "create-or-find-by-within-transactions-concurrent-tests"
blocked-by: null
closed-reason: null
---

## Context

Rails v8.1.4.1 adds five MySQL-only tests to `CreateOrFindByWithinTransactions`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/relations_test.rb:2541-2617`):

- three concurrent find or create by within repeatable read transactions
- three concurrent find or create by bang within repeatable read transactions
- three concurrent find or create by within savepoints in repeatable read transactions
- three concurrent find or create by within read committed transactions
- three concurrent find or create by bang within read committed transactions

All go through the private `three_concurrent_creates(method, isolation, requires_new:)`
helper (`relations_test.rb:2567-2617`): two `Thread`s each open
`Subscriber.transaction(isolation:)`, call `find_or_create_by` with a block that
counts down a `Concurrent::CountDownLatch` and waits on a `Concurrent::Event`,
while a `sql.active_record` subscriber makes both duplicate INSERTs meet at a
`Concurrent::CyclicBarrier` before either reads back. The main thread creates
the winner, sets the event, and asserts every thread's value is the winner and
`Subscriber.where(nick: "bob").count == 1`.

The trails twin (`packages/activerecord/test/cases/relations.test.ts`,
`describe.skipIf(adapterType === "sqlite")("CreateOrFindByWithinTransactions")`)
also ports `duel` (`relations_test.rb:2619-2650`) as a single sequential call,
not two racing transactions.

The `create_or_find_by` change these tests exercise
(`rewhere(attributes).lock(connection.create_or_find_by_lock).take!`,
`relation.rb:280-306`) is already ported in `packages/activerecord/lib/relation.ts`.

## Acceptance criteria

- [ ] The five tests are ported under their Rails names, gated to the MySQL lane
      as `current_adapter?(:Mysql2Adapter, :TrilogyAdapter)` gates them.
- [ ] `three_concurrent_creates` is ported with ruby-compat `Thread`s and the
      concurrent-ruby latch / event / cyclic-barrier ports trails already uses
      in `connection-pool.test.ts`, with the `sql.active_record` subscriber.
- [ ] `duel` is ported as two racing transactions, replacing the sequential
      stand-ins for "multiple find or create by (bang) within transactions".
- [ ] Verified on the MariaDB lane.
