---
title: "MemCacheStore#rescue_error_with and RedisCacheStore#failsafe match client errors by message and name, not class"
status: in-progress
updated: 2026-12-07
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11221
claim: "2026-12-07T11:24:21Z"
assignee: "active-support-ts-maps-to-no-rails-file"
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trails#10984.

Rails rescues by class:
`rescue Dalli::DalliError, ConnectionPool::Error, ConnectionPool::TimeoutError => error`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/cache/mem_cache_store.rb`,
`rescue_error_with`, `:278-288`).

memjs has no error class, so `rescueErrorWith` in
`packages/activesupport/lib/cache/mem-cache-store.ts` matches by shape: a bare `Error` or
`AggregateError` whose message is `MemJS <OP>: …`, `No servers available` or
`socket timed out …`, or whose `code` looks like an errno (`/^E[A-Z]+$/`); and generic-pool's
`TimeoutError` by `name`, because generic-pool does not export the class from its entry point.
`RedisCacheStore#failsafe` (`packages/activesupport/lib/cache/redis-cache-store.ts`) carries the
same kind of list (`CONNECTION_ERROR_CODES`, `error.name === "TimeoutError"`).

A message prefix is not an API: a memjs release that rewords an error stops being rescued, and
the store raises where Rails returns the fallback.

Two more memjs differences sit in the same file with no call-site receipt (prose is stripped
and the gates reject the tags as stale): `@mem_cache_options[:serializer] = Marshal`
(`initialize`) is omitted because memjs's `serializer` option is a different protocol, and
`c.get(key, options)` drops `options` because memjs's second parameter is the callback.

## Acceptance criteria

- `rescueErrorWith` and `RedisCacheStore#failsafe` rescue by `instanceof` on classes the client
  boundary raises (a wrapped client that raises one error class for every client failure, or a
  client that exports its error classes), not by message text or `name`.
- The failure-safety behaviors still pass for both stores, including a refused dual-stack
  `localhost` connection (`AggregateError`).
