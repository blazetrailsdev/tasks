---
title: "response-to-a-calls-to-hash-not-to-h"
status: blocked
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps:
  - rack-middleware-read-response-headers-through-hash
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-04T00:48:43Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: "needs rack-middleware-read-response-headers-through-hash: rack middleware index headers as plain objects"
closed-reason: null
---

## Context

`ActionDispatch::Response#to_a` is `commit!` then `rack_response @status, @headers.to_hash`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/http/response.rb:447-450`). `Rack::Headers < Hash`
(`vendor/rack/v3.2.8/lib/rack/headers.rb:8`) does not override `to_hash`, so Ruby returns the receiver
(`vendor/ruby/v3.3.11/hash.c:3497`) and allocates nothing.

trails' `toA` (`packages/actionpack/lib/action-dispatch/http/response.ts:594-597`) calls
`this._headers.toH()`, which is `Hash#to_h`. On a `Headers` subclass `toH` takes its conversion
arm (`packages/ruby-compat/lib/hash.ts:1336-1342`): a `keys().every` walk plus `Object.fromEntries`,
two allocations per response. The 2026-12-02 profile puts it at 0.42% of busy CPU (RFC 0271).

## Acceptance criteria

- [ ] `toA` calls `toHash()` as Rails does, and `rackResponse` receives the `Headers` itself; its
      `Record<string, string>` signature and the server handlers that read it accept a `Headers`.
- [ ] Bytes and time per `toA` call before and after are recorded.
