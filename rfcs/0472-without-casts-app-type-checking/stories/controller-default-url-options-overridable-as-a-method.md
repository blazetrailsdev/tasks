---
title: "controller-default-url-options-overridable-as-a-method"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12011
claim: "2026-12-29T04:15:59Z"
assignee: "add-delivery-method-is-callable-on-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

Rails declares `default_url_options` with `class_attribute :default_url_options`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/url_for.rb:100`),
whose instance reader is an ordinary method. An application overrides it per
request with `def default_url_options` in a controller (devise's test app:
`vendor/devise/v5.0.4/test/rails_app/app/controllers/application_controller.rb`,
`{locale: params[:locale]}.compact`).

trails declares it as a data property on the includer
(`packages/actionpack/lib/action-dispatch/routing/url-for.ts:53`, `:185`,
seated at `:201-210`), so a controller cannot override it with a method: a
class-body method or accessor is TS2611/TS2425. devise's test app works around
this with `Object.defineProperty(this.prototype, "defaultUrlOptions", { get })`
in `packages/devise/test/trails-app/app/controllers/application-controller.ts`.

## Acceptance criteria

- An app controller can override `defaultUrlOptions` with a method, as Rails'
  `def default_url_options` does, and `url_for` reads that override
  (`url-for.ts:59`, `:131`).
- devise's test-app `ApplicationController` drops its `defineProperty`
  workaround for the method override.
