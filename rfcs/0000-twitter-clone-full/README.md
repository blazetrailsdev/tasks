---
rfc: "0000-twitter-clone-full"
title: "twitter-clone runs Devise with no workarounds"
status: draft
created: 2026-12-16
updated: 2026-12-16
owner: "@deanmarano"
packages:
  - "devise"
  - "trailties"
  - "activerecord-cli"
clusters: []
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — twitter-clone runs Devise with no workarounds

## Summary

trails#11502 turned `examples/twitter-clone` into a full-stack app with every
Devise module but `omniauthable`, set up by Devise's own generators. It is the
first application to run `@blazetrails/devise` end to end, and it needed four
workarounds in app code. This RFC collects the port gaps behind them, so the
example becomes the plain Devise app a Rails developer would write.

## Motivation

The workarounds trails#11502 shipped, each with the gap behind it:

- `pnpm build` runs `trails build --no-check`, so nothing in the app is
  type-checked: the generated `app/views/devise/**` fail with ~93 errors
  because Devise's view helpers (`resource`, `resourceName`, `deviseMapping`,
  the Devise URL helpers, `currentUser` / `isUserSignedIn`) are untyped.
- `app/models/user.ts` declares `devise`, `skipConfirmationBang` and
  `lockAccessBang` by hand, and `ApplicationController` declares
  `authenticateUserBang`, `currentUser` and `isUserSignedIn`: the model modules
  have no public types, and the model type plugin cannot see gem class macros.
- `test/test-helper.ts` warms the schema cache itself: the test environment
  skips the boot warm, so Devise's synchronous `build_resource` builds an
  attribute-less record.
- The layout uses `<%= await notice %>`, where `devise:install`'s README tells
  the user to write `<%= notice %>`.

## Design

One story per gap; each story's acceptance criteria names the workaround it
removes from `examples/twitter-clone`.

- `devise-view-helpers-untyped-in-app-views`: type Devise's helpers in app
  views and controllers; the example drops `--no-check`.
- `devise-model-modules-have-no-public-types`: type `Base.devise` and export
  one interface per model module.
- `model-type-plugin-registers-gem-class-macros`: let a package register a
  class macro with the model type plugin, and register `devise`, so a model
  carries no Devise `declare` lines.
- `test-env-leaves-schema-cache-cold-for-sync-new`: warm the schema cache for
  the test environment in trailties' test setup.
- `devise-install-readme-flash-snippet-needs-await`: fix the install README's
  flash snippet.

## Non-goals

- **omniauthable:** needs an OmniAuth port, which is its own work.
- **Other example apps:** this RFC is scoped to the gaps twitter-clone found.

## Alternatives considered

- **Leave the stories in their package RFCs (0309, 0357, 0297):** package RFC
  stories are never in the ready queue, and spread over three RFCs nothing
  shows they share one goal.

## Rollout

1. `devise-view-helpers-untyped-in-app-views`,
   `devise-model-modules-have-no-public-types`,
   `test-env-leaves-schema-cache-cold-for-sync-new`,
   `devise-install-readme-flash-snippet-needs-await` (independent).
2. `model-type-plugin-registers-gem-class-macros` (after
   `devise-model-modules-have-no-public-types`).

## Verification

`examples/twitter-clone` builds with `trails build` (type checking on) and
holds none of the four workarounds above: no `--no-check`, no Devise `declare`
lines in `app/models/user.ts` or `app/controllers/application-controller.ts`,
no schema warm in `test/test-helper.ts`. Its suite stays green.

## Open questions

None.

## Changelog

- 2026-12-16: initial RFC; stories moved from 0309-devise, 0357-trailties and
  0297-activerecord-cli.
