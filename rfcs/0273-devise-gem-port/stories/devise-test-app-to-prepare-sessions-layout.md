---
title: "devise test app: port config.to_prepare's SessionsController.layout"
status: done
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11368
claim: "2026-12-12T00:30:04Z"
assignee: "devise-controllers-helpers-and-url-helpers-tests"
blocked-by: null
closed-reason: null
---

## Context

devise's test app sets the sessions controller's layout in a `to_prepare` hook
(`vendor/devise/v5.0.4/test/rails_app/config/application.rb:38-41`,
`config.to_prepare { Devise::SessionsController.layout "application" }`).
`packages/devise/test/trails-app/config/application.ts` omits that block. The
recall tests in `packages/devise/test/failure-app.test.ts` pass anyway, because
`layouts/application.html.tse` (added in trails#11348) is the implicit layout.

## Acceptance criteria

- `application.ts` registers `this.config.toPrepare(() => SessionsController.layout("application"))`,
  in the same position as Rails' block, reaching `Devise::SessionsController`
  through its namespace seat as Rails does through autoload.
- `failure-app.test.ts` and `trails-app/boot.trails.test.ts` pass when run alone.
