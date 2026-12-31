---
title: "callback-objects-and-listeners-type-their-parameters"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12100
claim: "2026-12-31T01:00:02Z"
assignee: "callback-objects-and-listeners-type-their-parameters"
blocked-by: null
closed-reason: null
---

## Context

`parity:types:unknown` counts public members that take a callback with a parameter typed `never` (trails#12084). These were already on main when the gate landed. An app hits the first three; each was found by the gate and not compiled, so reproduce first.

- `packages/actionpack/lib/abstract-controller/callbacks.ts:43-45`: `CallbackObject` types the controller `never` in `before`, `after` and `around`, so `beforeAction({ before(controller) { … } })` cannot use it. It reaches nine class macros. Rails passes the controller: `vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/callbacks.rb`, through `ActiveSupport::Callbacks::CallTemplate::ObjectCall`.
- `packages/activesupport/lib/notifications/fanout.ts:77`: `CallableListener`, taken by `Notifications.subscribe`, `monotonicSubscribe` and `subscribed`.
- `packages/rack-contrib/lib/contrib/callbacks.ts:5-6`: `Callbacks#before` and `#after`.
- `packages/activesupport/lib/testing/assertions.ts:860,886`: `assertIncludes` and `assertNotIncludes` take a collection whose `isInclude` is given `never`.

## Acceptance criteria

- An unannotated callback at each of the first three sites gets the argument types its Ruby passes, and an annotated one still compiles.
- A type test in each package holds a valid and an invalid use.
- A site that is not a callback an app writes, such as the collection of `assertIncludes`, is typed `unknown` or named in the PR with the reason it stays.
- Types only: no run-time change, and no `any` added.
