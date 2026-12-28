---
title: "activerecord: TypeCaster::Connection#type_for_attribute leases through with_connection (call row)"
status: ready
updated: 2026-10-10
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord"]
deps:
  - with-connection-sync-is-a-lease-no-claude-md-section-ratifies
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

`TypeCaster::Connection#type_for_attribute` reads the cast type with
`@klass.with_connection { |c| column.fetch_cast_type(c) }`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/type_caster/connection.rb:23`). trails calls
`this._klass.connectionPool().withConnectionSync((connection) => column.fetchCastType(connection))`
(`packages/activerecord/lib/type-caster/connection.ts`), because the method is synchronous and reached
from Arel type casting, while `withConnection` returns a promise. The missing `with_connection` call is
baselined in `packages/activerecord/parity/call-mismatches-exclude/activerecord/type-caster/connection.json`,
whose reason still says the body takes a permanent checkout.

Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] The body makes Rails' `with_connection` call through the settled sync shape, or no longer needs a connection here. Rails' own comment at the call site says the connection goes away after 8.1. Name the route in the PR.
- [ ] The baseline row is deleted.

## Verification

```bash
pnpm parity:api:calls && pnpm parity:api:calls:args
```
