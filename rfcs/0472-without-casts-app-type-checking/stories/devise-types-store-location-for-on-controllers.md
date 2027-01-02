---
title: "Devise types storeLocationFor and storedLocationFor on controllers"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["devise"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

Found in trailmap#315 (alpha0.23). Devise includes `StoreLocation` into its controller helpers (`packages/devise/lib/controllers/helpers.ts:323`), so every controller answers `storeLocationFor` and `storedLocationFor` at run time. The `ActionController.Base` augmentation in the same file (`helpers.ts:36-55`) types `signIn`, `signInAndRedirect` and the rest, but neither of these two. `packages/devise/lib/controllers/store-location.ts:22,33` has their signatures.

Both are public in Devise (`lib/devise/controllers/store_location.rb`) and its documentation tells applications to call them. trailmap has to write this by hand, in `app/controllers/users/omniauth-callbacks-controller.ts:6`:

```ts
declare;
storeLocationFor: (scope: string, location: string) => Promise<void>;
```

Without it `trails-tsc` fails with TS2339, "Property 'storeLocationFor' does not exist on type 'OmniauthCallbacksController'".

## Acceptance criteria

- `this.storeLocationFor(scope, location)` and `this.storedLocationFor(scope)` type-check in a controller of an app that imports `@blazetrails/devise`, with no `declare` and no cast, and with the signatures of `store-location.ts`.
- Devise's type test covers both calls.
- The methods `store-location.ts` marks `@internal` are not added to the public type.
