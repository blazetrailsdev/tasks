---
title: "actionpack: a controller cannot override appendInfoToPayload or cleanupViewRuntime with a method"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12011
claim: "2026-12-29T04:15:59Z"
assignee: "add-delivery-method-is-callable-on-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

Rails documents `append_info_to_payload` and `cleanup_view_runtime` as override
points (`# :doc:`), and an app overrides them with a method that calls `super`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/instrumentation.rb:99`,
`:105`).

trails declares both on the controller as properties
(`packages/actionpack/lib/action-controller/base.ts:700`, `:702`:
`declare appendInfoToPayload: typeof appendInfoToPayload`), so the ordinary
override does not compile:

```ts
class UsersController extends ActionController.Base {
  override appendInfoToPayload(payload: Record<string, unknown>) {
    return super.appendInfoToPayload(payload);
  }
}
// TS2425: Class 'Base' defines instance member property 'appendInfoToPayload'
// TS2855: Class field 'appendInfoToPayload' ... is not accessible via super
```

At runtime the override works, so only the declaration is wrong. Found porting
lograge (trails#11767): `packages/lograge/test/trailtie.trails.test.ts` assigns
to the prototype to get past it. The same class of problem was fixed for
`Included<>` mixins in `included-types-module-functions-as-unoverridable-properties`
(trails#9231), and `controller-default-url-options-overridable-as-a-method`
covers `defaultUrlOptions` only.

## Acceptance criteria

- [ ] `appendInfoToPayload` and `cleanupViewRuntime` are declared as methods on `ActionController::Base`, so a subclass overrides each with a method and calls `super`, as in Rails. `API` is checked and fixed too if it has the same declaration.
- [ ] The other members `base.ts` declares as `typeof fn` are checked against Rails, and each one Rails documents as an override point is converted.
- [ ] A type-checked test overrides both in a controller subclass and calls `super`.
- [ ] `packages/lograge/test/trailtie.trails.test.ts` uses a class-body override instead of assigning to the prototype.
