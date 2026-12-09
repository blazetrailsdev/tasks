---
title: "Port SolidErrors::Engine, the dummy app, and the engine and subscriber tests"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors", "trailties"]
deps:
  [
    "solid-errors-subscriber-report",
    "solid-errors-module-configuration",
    "error-reporter-report-awaits-an-async-subscriber",
    "bootstrap-initialize-error-reporter",
  ]
deps-rfc: []
est-loc: 560
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §1, §2 and §4.

- `vendor/solid_errors/v0.9.1/lib/solid_errors/engine.rb:1-24` —
  `isolate_namespace SolidErrors`;
  `config.solid_errors = ActiveSupport::OrderedOptions.new`; initializer
  `"solid_errors.config"`, which copies each option onto the module with
  `SolidErrors.public_send(:"#{name}=", value)` and raises when
  `send_emails?` is true and `ActionMailer` is not defined; initializer
  `"solid_errors.active_record.error_subscriber"`, which runs
  `Rails.error.subscribe(SolidErrors::Subscriber.new) if SolidErrors.enabled`.
- `vendor/solid_errors/v0.9.1/test/dummy/` — the app the tests boot:
  `config/application.rb` (requires the active_model, active_record,
  action_controller, action_mailer and action_view railties; a content
  security policy with a nonce generator and
  `content_security_policy_nonce_directives = %w[script-src style-src]`,
  `:34-40`; `config.filter_parameters += [:password]`, `:42`),
  `config/routes.rb` (`mount SolidErrors::Engine, at: "/solid_errors"`,
  `post "reports" => "reports#create"`, a root route),
  `config/database.yml` (SQLite), `config/environments/test.rb`,
  `app/controllers/reports_controller.rb`, `app/jobs/report_job.rb`,
  `db/schema.rb`.
- `vendor/solid_errors/v0.9.1/test/test_helper.rb` — boots the dummy.

Tests:

- `test/engine_test.rb` (2): `test_subscriber_is_enabled_when_enabled_is_true`,
  `test_subscriber_is_disabled_when_enabled_is_false`. Both run the two
  initializer blocks by hand and read `Rails.error`'s `@subscribers`.
- `test/solid_errors/subscriber_test.rb` (3): "errors named in ignored_errors
  are not recorded while others are", "ignored_errors accepts classes as well
  as names", "the built-in ignored errors still apply alongside
  ignored_errors".

`packages/turbo/test/dummy` and `packages/lexxy/test/dummy` are the dummy-app
shapes to follow; `packages/solid-cable/lib/engine.ts` is the engine shape.
`bootstrap-initialize-error-reporter` (in the `trailties-surfaced-deviations`
RFC, `draft` on 2026-12-09) sets `Trails.error.logger`; promote it before
claiming this story.

## Acceptance criteria

- [ ] `lib/engine.ts` ports the engine line for line. `config.solidErrors` is
      an `OrderedOptions`. The config initializer's
      `public_send(:"#{name}=", value)` takes an option name the app
      supplies, an open set, so it stays a computed-name `rbFSend`; the PR
      body cites the "A dispatch by name is spelled directly" rule for it.
- [ ] The `defined?(ActionMailer)` check reads `TopLevel.ActionMailer`, and
      the raise keeps the gem's message byte for byte, including the missing
      space between its two sentences (`engine.rb:15-16`).
- [ ] An initializer runs `Record.connectsTo(SolidErrors.connectsTo)` when it
      is set, after `solid_errors.config`, with the
      `@inventedArm connectsTo — PERMANENT` receipt solid-cable's engine
      carries (RFC §4).
- [ ] The engine's `app/` autoload paths cover the layout the scaffold story
      chose, and nothing under them is imported while the engine module is
      evaluated. A test loads the package entry and asserts
      `SolidErrors.ApplicationController` is not yet defined.
- [ ] `test/dummy` is a trails app: `config/application.ts` with the same
      railties, the CSP block and nonce settings, and `filterParameters`
      including `"password"`; `config/routes.ts` with the `reports` route and
      a root route; `ReportsController#create` and `ReportJob#perform` as the
      gem has them (`Trails.error.handle(() => { throw … })`, then
      `head("ok")`); the errors schema loaded from
      `test/support/errors-schema.ts`. The `mount` line is added by
      `solid-errors-routes-and-errors-controller`, when there is something to
      mount.
- [ ] `test/test-helper.ts` boots the dummy once and wraps each test in a
      transaction, so the tables are empty at the start of every test, as
      `rails/test_help` gives the gem.
- [ ] `test/engine.test.ts` ports the 2 tests under their names. They read
      the reporter's private subscriber list
      (`instance_variable_get(:@subscribers)`); the port reads the same
      private field through a cast and adds no public reader.
- [ ] `test/solid-errors/subscriber.test.ts` ports the 3 tests. Each
      `Rails.error.report(...)` is `await Trails.error.report(...)`.
- [ ] A raising subscriber does not break the request: with the logger set by
      `bootstrap-initialize-error-reporter`, a forced failure of
      `Error.create!` is logged at `fatal` and the dummy's `POST /reports`
      still answers 200. A `.trails.test.ts` pins it.

## Definition of done

Subscribing the subscriber by hand in the test helper, instead of through the
engine's initializer, does not close this story.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/engine.test.ts packages/solid-errors/test/solid-errors/subscriber.test.ts
pnpm parity:changed
```
