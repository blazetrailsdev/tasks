---
title: "Port SolidErrors::ApplicationController, basic auth and Page"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-dashboard
packages: ["solid-errors"]
deps: ["solid-errors-engine-dummy-app-and-subscriber-tests"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §4 and §7.
`vendor/solid_errors/v0.9.1/app/controllers/solid_errors/application_controller.rb:1-28`.

- `:2` — `class ApplicationController <
SolidErrors.base_controller_class.constantize`.
- `:3-4` — `layout "solid_errors/application"`,
  `protect_from_forgery with: :exception`.
- `:6` — `http_basic_authenticate_with name: SolidErrors.username, password:
SolidErrors.password if SolidErrors.password`.
- `:9` — `OverflowError = Class.new(StandardError)`.
- `:10-26` — `class Page`, adapted by the gem from pagy: readers `count`,
  `items`, `pages`, `first`, `last`, `prev`, `next`, `offset`, `from`, `to`,
  and `initialize(collection, params)`.

Test: `vendor/solid_errors/v0.9.1/test/solid_errors_test.rb:10-12`,
`test_default_base_controller`:
`assert_equal ActionController::Base, SolidErrors::ApplicationController.superclass`.

## Acceptance criteria

- [ ] The superclass is `constantize(SolidErrors.baseControllerClass)`, read
      when the module is evaluated, so the file is loaded only by the
      engine's autoloading, after `solid_errors.config` (RFC §4). The default
      string `"::ActionController::Base"` resolves through `constGet` with
      its leading `::`.
- [ ] A `.trails.test.ts` sets `config.solidErrors.baseControllerClass` to
      another controller in a second boot of the dummy and asserts the
      superclass follows.
- [ ] `layout("solid-errors/application")`, `protectFromForgery({ with: "exception" })` and the
      conditional `httpBasicAuthenticateWith({ name, password })` run in the
      class's static block in the gem's order. The condition is Ruby
      truthiness on `SolidErrors.password`: an empty string installs basic
      auth.
- [ ] `OverflowError` is a class extending `StandardError`, seated on the
      controller, with the Ruby path
      `SolidErrors::ApplicationController::OverflowError`. Nothing in the gem
      raises it; it is ported because it is there.
- [ ] `Page` is a nested class with the ten readers. `collection.count` is a
      query in trails, so its `initialize` is async and `Page` follows
      the "async `initialize` is an awaited `static new`" rule, and the PR
      body names the caller that becomes `await Page.new(...)`
      (`ErrorsController#show`).
- [ ] `Page`'s arithmetic keeps Ruby's: `(params[:items] || 20).to_i` (so
      `"abc"` is 0 and the next line divides by it: `@count.to_f / 0` is
      `Infinity` or `NaN`, and `.ceil` raises `FloatDomainError`; the port
      raises the same class), `[…, 1].max`, a page above `pages` clamped to
      `pages`, `first` / `prev` `nil` on page 1, `last` / `next` `nil` on the
      last page. A page of 0 or less is not clamped up; pin what it gives.
- [ ] `test/solid-errors.test.ts` gains `test_default_base_controller` under
      its name.
- [ ] `test/application-controller.trails.test.ts` covers `Page` for an empty
      collection, one page, a middle page, the last page, an out-of-range
      page and a non-numeric `items`; and basic auth: 401 without
      credentials, 200 with them, and no challenge when no password is set.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/solid-errors.test.ts packages/solid-errors/test/application-controller.trails.test.ts
pnpm parity:changed
```
