---
title: "rack-middleware-read-response-headers-through-hash"
status: in-progress
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11120
claim: "2026-12-04T19:17:28Z"
assignee: "callbacks-catch-frame-request-profile-measurement"
blocked-by: null
closed-reason: null
---

## Context

`response-to-a-calls-to-hash-not-to-h` wants `ActionDispatch::Response#toA` to hand
`rackResponse` the `Rack::Headers` itself (`@headers.to_hash`,
`vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/http/response.rb:447-450`;
`Hash#to_hash` returns self, `vendor/ruby/v3.3.11/hash.c:3497`). Tried on
2026-12-03: trails' `Rack::Headers` (`packages/rack/lib/headers.ts:90`) is a
`Hash` with Map storage, but `RackHeaders` (`packages/rack/lib/index.ts:9`) is a
plain `Record`, and the rack middleware index response headers as a plain
object (`etag.ts:36-45`, `conditional-get.ts:26-51`, `content-length.ts`,
`content-type.ts`, `deflater.ts`, `sendfile.ts`, `common-logger.ts`,
`show-status.ts`, `static.ts`, `files.ts`, `lint.ts`, `mock-response.ts`), as
do actionpack's tests (`response.test.ts:88,162,177,312,337`). Rack 3 middleware
in Ruby read `headers[k]` through `Hash#[]`, which a `Headers` answers; the JS
`headers[k]` does not.

## Acceptance criteria

- [ ] `RackHeaders` admits `Rack::Headers`, and every rack middleware and server
      handler that reads or writes response headers does so through the
      `Hash`-dispatching form (`get`/`set`/`delete`, or ruby-compat helpers
      that dispatch), so a `Headers` and a plain object both work.
- [ ] Then `toA` calls `toHash()` and `rackResponse` takes `Headers`
      (story `response-to-a-calls-to-hash-not-to-h`).
