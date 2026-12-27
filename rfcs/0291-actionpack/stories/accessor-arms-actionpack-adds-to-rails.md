---
title: "accessor-arms-actionpack-adds-to-rails"
status: draft
updated: 2026-12-27
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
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

Uncovered by `compare-a-set-accessor-with-its-ruby-writer`, which pairs a Ruby `x=` with its `set x` accessor and the two halves of a get/set pair apart. Before it these bodies were in no arms row. List them with `pnpm parity:api:arms:report`. Line numbers are from that PR.

- `Cache::Response#last_modified=` and `#date=`: `packages/actionpack/lib/action-dispatch/http/cache.ts:235` and `:251` against `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/cache.rb:193` and `:207`. Rails is one `set_header` of `utc_time.httpdate`; the port branches on `Date`, `Time` and an instant.
- `Parameters.parameter_parsers=`: `packages/actionpack/lib/action-dispatch/http/parameters.ts:65` against `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/parameters.rb:46`. Rails is one `transform_keys`; the port hand-writes the loop, although activesupport has `transformKeys`.
- `MimeNegotiation#formats`: `packages/actionpack/lib/action-dispatch/http/mime-negotiation.ts:62` against `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/mime_negotiation.rb:72`. Rails uses `Array(Mime[...])` and `[Mime[:js]]`; the port adds three ternaries for a missing type.
- `Request#remote_ip`: `packages/actionpack/lib/action-dispatch/http/request.ts:319` against `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/request.rb:317`.
- `Metal#response=`: `packages/actionpack/lib/action-controller/metal.ts:164` against `vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal.rb:268`. The port adds an `if` and a `throw` for a body whose close is async.
- `ParamsWrapper::Options#name`: `packages/actionpack/lib/action-controller/metal/params-wrapper.ts:114` against `vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/params_wrapper.rb:141`. Drops the second `return super if @name_set`, inside `@mutex.synchronize`.

## Acceptance criteria

- `pnpm parity:api:arms:report` lists none of the pairs above, or the arm left over carries an `@inventedArm` receipt whose language limit is stated in the PR.
