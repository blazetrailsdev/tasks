---
title: "Warden hook and omniauth phase callbacks type their parameters"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: never-types
packages: ["warden", "omniauth"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12084
claim: "2026-12-30T19:36:04Z"
assignee: "normalizes-rescue-from-and-deprecation-callbacks-infer-their-parameter"
blocked-by: null
closed-reason: null
---

## Context

`packages/warden/lib/hooks.ts:6` has `type Callback = (...args: never[]) => unknown`, and `packages/warden/lib/manager.ts:17` the same as `SerializerBlock`. Compiled on trails `b4a4ce85df`, these fail with TS2339 on `never`:

```ts
Manager.afterSetUser((user, auth, opts) => {
  auth.logout(opts.scope);
});
Manager.serializeIntoSession((user) => user.id);
Manager.serializeFromSession((id) => id.length);
```

That is 15 methods. The gem yields fixed arguments per hook: `vendor/warden/v1.2.9/lib/warden/hooks.rb:53` (`after_set_user`) and the hooks after it, and `vendor/warden/v1.2.9/lib/warden/manager.rb:69` (`serialize_into_session`). The user is whatever the app stores, but the proxy, the options and the env are known.

`packages/omniauth/lib/omniauth.ts:125` and `packages/omniauth/lib/builder.ts:10` have `type Block = (...args: never[]) => unknown`, used by `onFailure`, `beforeOptionsPhase`, `requestValidationPhase`, `beforeRequestPhase`, `afterRequestPhase`, `beforeCallbackPhase` and the `set…` writers, 12 methods in all. Found by the scan and not compiled one by one. Each is called with the Rack env: `vendor/omniauth/v2.4.2/lib/omniauth.rb:60` and `:92`, `vendor/omniauth/v2.4.2/lib/omniauth/builder.rb:3` and `:11`.

12 test casts of `setRequestValidationPhase(validationPhase as never)` in the omniauth strategy packages exist because `Phase` is not a type a test can name.

## Acceptance criteria

- Each warden hook's callback gets the argument types its Ruby yields, with the proxy, options and env typed. The user has a type an app can use without a cast; state the choice in the PR.
- Each omniauth block gets the env type.
- An annotated callback, such as `(user: User, auth) => …`, still compiles.
- The type tests of both packages hold a valid and an invalid use of a callback parameter.
- The `setRequestValidationPhase` test casts are removed.
- Types only: no run-time change, and no `any` added.
