---
title: "Request path settles synchronous work without a promise"
status: draft
updated: 2026-12-07
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps:
  - conduit-cpu-per-request-below-rails
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On the 2026-12-07 rig CPU pass (c7i.4xlarge, 4,000 users, trails `3969b3dc67`), `runMicrotasks`
self time is 2.01% of busy CPU (2.2% on main). The feed mix creates about 182 promises per request
(200 on main), measured locally with an `async_hooks` init counter. The largest sources after the
monitor fast path:

- `actionpack/lib/action-dispatch/http/response.ts` (`Response#each` / body close, dist `response.js:374,382`): ~6 per request
- `actionpack/lib/action-controller/metal.ts` (dist `metal.js:218`, `dispatch`)
- `rackup/lib/handler/node.ts` (dist `node.js:516`)
- `activerecord/lib/relation.ts` `loadAsync` / `load` (dist `relation.js:549`)
- `actionpack/lib/action-dispatch/middleware/executor.ts` (dist `executor.js:14`)
- `activerecord/lib/connection-adapters/abstract/connection-pool.ts` (dist `connection-pool.js:575`, `with_connection`)
- `activerecord/lib/connection-adapters/abstract/query-cache.ts` (dist `query-cache.js:96`)
- `abstract/database-statements.ts` (dist `:290`) and `abstract/transaction.ts` (dist `:624`)

Rails runs each of these synchronously (`action_dispatch/http/response.rb`, `action_controller/metal.rb`,
`active_record/connection_adapters/abstract/connection_pool.rb` `with_connection`), so every
promise on a path whose work completed synchronously is a cost the port adds. The monitor and SQLite3
`perform_query` already settle synchronously when uncontended (`3969b3dc67`).

## Acceptance criteria

- Each listed site answers a value, not a promise, when its work completed synchronously, following
  `monSynchronize`'s shape (`packages/ruby-compat/lib/monitor.ts`); a site that must stay async
  records why in its story comment.
- Promises per feed-mix request, before and after, recorded.
- `runMicrotasks` share on a rig CPU pass at or under 1%, or the remaining share named by site.
