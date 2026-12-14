---
title: "Mysql2::Client#isClosed is !CONNECTED (client.c:583-585)"
status: draft
updated: 2026-12-07
rfc: "0189-activerecord-surfaced-deviations"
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
closed-reason: null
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
