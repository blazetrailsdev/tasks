---
title: "isolated-engine-mailer-gets-application-url-helpers"
status: closed
updated: 2026-12-28
rfc: "0357-trailties"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at dfe898c189, 2026-12-27): runInherited in trailties/lib/application/finisher.ts:345, tested in trailties/test/trailties/engine.test.ts (trails#11700)."
---

## Context

`vendor/rails/v8.1.4.1/actionmailer/lib/action_mailer/railtie.rb:39` extends `AbstractController::Railties::RoutesHelpers.with(app.routes, false)` onto `ActionMailer::Base`. Its `inherited` hook (`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/railties/routes_helpers.rb:10-20`) includes an isolated engine's `railtie_routes_url_helpers` into a mailer defined under that engine's namespace, instead of the application's.

trails calls `RoutesHelpers.with(routes, false)(this)` on the mailer base only (`packages/trailties/lib/trailties/action-mailer.ts:87`), so the namespace arm never runs for a subclass. Controllers had the same bug: `polymorphicPath` in an isolated engine's controller answered the application's route. That is fixed in `defineController` (`packages/trailties/lib/application/finisher.ts`), which includes the namespace's helpers when the autoloader seats the controller. `_registerAutoloaded` in the same file takes only the `DescendantsTracker` path for a mailer.

## Acceptance criteria

- [ ] A mailer under an isolated engine's namespace gets that engine's `_url` helpers, without path helpers (`include_path_helpers = false`).
- [ ] A test covers it and fails without the change.
