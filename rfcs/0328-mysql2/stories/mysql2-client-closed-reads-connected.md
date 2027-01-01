---
title: "Mysql2::Client#isClosed is !CONNECTED (client.c:583-585)"
status: closed
updated: 2027-01-01
rfc: "0328-mysql2"
cluster: null
packages: ["mysql2"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed by trails#11533 (092830c24e). packages/mysql2/lib/client.ts:1434-1436 is isClosed() { return !this.connected; }, as vendor/mysql2/0.5.6/ext/mysql2/client.c:583-586 is, and ping() at :1438-1441 answers false through the same predicate. The socket-state read moved to connectionLost (:198), which only clears connected once a call notices the loss. Checked by reading trails a376c22157; the MariaDB adapter tests were not run again for this."
---

## Context

`Mysql2::Client#closed?` is `!CONNECTED(wrapper)`
(`vendor/mysql2/0.5.6/ext/mysql2/client.c:583-585`), and `ping` answers false
for `!CONNECTED` (`:1224-1225`). After trails#11244 the port holds `CONNECTED`
as `Client`'s `connected` field (cleared by `close()`, an observed
server-gone/lost or read-timeout failure, a failed `ping`, and the write-timeout
destroy), but `isClosed()` (`packages/mysql2/lib/client.ts`) still reads
node-mysql2's socket state (`_closing`, `_fatalError`, `_protocolError`,
`stream.destroyed`). So the two predicates disagree after an unobserved
server-side drop: `closed?` is true in trails and false in the gem.

## Acceptance criteria

- `isClosed()` answers `!this.connected`, the gem's `closed?`, and `ping` uses the
  same predicate.
- `Mysql2Adapter#active` / reconnect behaviour in
  `packages/activerecord/test/cases/adapter.test.ts` (AdapterConnectionTest) stays
  green on both MariaDB lanes; where a test depended on the eager socket read,
  converge it to the gem's observed-failure semantics.
