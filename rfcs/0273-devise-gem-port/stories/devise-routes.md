---
title: "devise: port lib/devise/rails/routes.rb (devise_for, devise_scope, authenticate)"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-core
packages: ["devise", "actionpack"]
deps: [devise-mapping-and-models-dsl]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11292
claim: "2026-12-09T13:41:28Z"
assignee: "devise-routes"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2. `vendor/devise/v5.0.4/lib/devise/rails/routes.rb` (514): reopens
`ActionDispatch::Routing::RouteSet#finalize!` and `Mapper` with
`devise_for`, `devise_scope`, `authenticate`, `authenticated`,
`unauthenticated`, and the `devise_session` / `devise_password` /
… route builders.

## Acceptance criteria

- File ported; methods installed on actionpack's `Mapper` by `include()`.
- `parity:api` row at 100%; tests land in `devise-routes-test`.
