---
title: "devise-per-mapping-helpers-untyped"
status: in-progress
updated: 2026-12-30
rfc: "0424-devise-gallery-example"
cluster: null
packages:
  - "devise"
  - "trailties"
deps:
  - devise-view-helpers-untyped-in-app-views
deps-rfc: []
est-loc: 500
priority: null
pr: trails#12088
claim: "2026-12-30T21:17:32Z"
assignee: "devise-install-readme-flash-snippet-needs-await"
blocked-by: null
closed-reason: null
---

## Context

`deviseFor("users")` defines helpers named after each mapping at run time
(`define_helpers`, `vendor/devise/v5.0.4/lib/devise/controllers/helpers.rb:112-138`):
`authenticateUserBang`, `isUserSignedIn`, `currentUser`, `userSession`, plus
the `devise_group` variants. Nothing types them, on controllers or in views.
`examples/twitter-clone` (trails#11502) declares three of them on
`app/controllers/application-controller.ts`:

    declare authenticateUserBang: () => Promise<void>;
    declare currentUser: () => Promise<User | null>;
    declare isUserSignedIn: () => Promise<boolean>;

and its layout's `isUserSignedIn()` call fails `trails build`'s type check.

The names depend on the app's routes, so the types have to come from them.
`trails build` already writes `.trails/routes-augmentation.d.ts` from
`config/routes.ts` for the route helpers; this story has it also emit, for each
`deviseFor` mapping, the four helpers above on `ActionController::Base` and
the view helper registry, typed with the mapping's model class.

## Acceptance criteria

- With `this.deviseFor("users")` in `config/routes.ts`, `bin/trails build`
  types `currentUser(): Promise<User | null>`, `isUserSignedIn()`,
  `userSession()` and `authenticateUserBang()` on controllers and in views.
- The three `declare` lines are removed from
  `examples/twitter-clone/app/controllers/application-controller.ts`.
- `examples/twitter-clone`'s `build` and `pretest` scripts drop `--no-check`
  (with `devise-view-helpers-untyped-in-app-views` landed, this is the last
  view error), and the README's "nothing is type-checked" note goes.
