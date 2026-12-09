---
title: "routing-constraints-await-an-async-constraint"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11292
claim: "2026-12-09T14:42:31Z"
assignee: "routing-constraints-await-an-async-constraint"
blocked-by: null
closed-reason: null
---

## Context

`ActionDispatch::Routing::Mapper::Constraints#matches?`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/routing/mapper.rb:51-56`)
reads each constraint's `matches?` / `call` result with Ruby truthiness, and
`#serve` (`mapper.rb:58-62`) answers the `X-Cascade: pass` 404 when it is
false. The port (`packages/actionpack/lib/action-dispatch/routing/mapper.ts`,
`Constraints#matches` / `#serve`) is synchronous, so a constraint that answers
a promise is read as truthy and its rejection has no owner.

Devise's route constraints are such constraints. `authenticate`,
`authenticated` and `unauthenticated`
(`vendor/devise/v5.0.4/lib/devise/rails/routes.rb:362-401`, and
`constraints_for`, `:475-484`) call `request.env["warden"].authenticate!` /
`authenticate?` / `user`, which are async in `@blazetrails/warden`
(`packages/warden/lib/proxy.ts`). Ported in `packages/devise/lib/trails/routes.ts`
they answer promises.

`Journey::Router#serve` already awaits `app.serve(req)`
(`packages/actionpack/lib/action-dispatch/journey/router.ts`), so the first
async caller is one frame up. `RouteSet#recognize_path_with_request`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_dispatch/routing/route_set.rb:923-954`)
calls `app.matches?(req)` from a synchronous entry point.

## Acceptance criteria

- `Constraints#matches` answers `boolean | Promise<boolean>`: synchronous when
  every constraint is, a promise once a constraint answers one, each result
  read with Ruby truthiness in Rails' order (`matches?` arm, then `call` arm).
- `Constraints#serve` awaits `matches` before choosing between the pass 404 and
  the strategy.
- `recognizePathWithRequest` raises when `matches` hands it a promise
  (CLAUDE.md, "Every promise has an owner").
- Tests: an async `matches` constraint and an async lambda constraint, each
  both passing and failing, dispatched through a route set; and the
  `recognizePath` raise.
