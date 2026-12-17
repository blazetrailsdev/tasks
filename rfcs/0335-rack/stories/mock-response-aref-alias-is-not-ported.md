---
title: "rack: port MockResponse's alias [] new"
status: draft
updated: 2026-12-17
rfc: "0335-rack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while porting `Hashie::Mash[]` in trails#11532. `Rack::MockResponse` defines `class << self; alias [] new; end` (`vendor/rack/v3.2.8/lib/rack/mock_response.rb:38-40`), so `MockResponse[status, headers, body]` is `MockResponse.new(status, headers, body)`.

`packages/rack/lib/mock-response.ts` does not port the alias, so `MockResponse.get` is the one inherited from `Response` (`packages/rack/lib/response.ts:254`), which calls `new this(body, status, headers)`. `MockResponse`'s constructor takes `(status, headers, body, errors)`, so the arguments land in the wrong slots: `MockResponse.get(200, {}, ["ok"])` raises `undefined method 'to_i' for an instance of Array`, while `await MockResponse.new(200, {}, ["ok"])` works. The inherited `get` would also skip the awaited `bufferedBodyBang` that `static new` (`mock-response.ts:93`) runs.

## Acceptance criteria

- [ ] `MockResponse` has its own `static get(status, headers, body, errors = null)` that answers what `static new` answers (an awaited `MockResponse`).
- [ ] `self.[]` is declared for `Rack::MockResponse` in `packages/parity/lib/api-compare/operator-order-spelling.ts`, as it is for `Rack::Response`; no `@noRailsEquivalent` receipt.
- [ ] A test in `packages/rack/test/` that fails on the current code.
