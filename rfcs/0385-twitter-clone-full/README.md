---
rfc: "0385-twitter-clone-full"
title: "twitter-clone: Devise with no workarounds, served through Vite with a Tailwind UI"
status: superseded
superseded-by: "0424-devise-gallery-example"
created: 2026-12-16
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - "actionpack"
  - "actionview"
  - "activerecord-cli"
  - "activestorage"
  - "devise"
  - "trailties"
  - "vite-plugin-trails"
  - "vite-trails"
clusters: []
---

# RFC 0385 — twitter-clone: Devise with no workarounds, served through Vite with a Tailwind UI

> **Superseded by [RFC 0424](../0424-devise-gallery-example/README.md) on 2026-12-30:** `examples/devise-gallery` is the full Devise example. The five open port-gap stories moved there. The three Vite and Tailwind stories for twitter-clone were closed without being built.

## Summary

trails#11502 (open) makes `examples/twitter-clone` a full-stack app with
every Devise module but `omniauthable`, set up by Devise's own generators. It
is the first application to run `@blazetrails/devise` end to end, and it
carries three workarounds in app code plus one documentation gap. This RFC
collects the port gaps behind them, so the example becomes the plain Devise
app a Rails developer would write. It also makes twitter-clone the first
example served by `@blazetrails/vite-plugin-trails`' in-process dev server,
with a full HTML UI styled by Tailwind through Vite. It builds on trails#11502 and stays `draft`
until that PR merges (see Rollout).

## Motivation

The workarounds trails#11502 adds, each with the gap behind it:

1. `pnpm build` runs `trails build --no-check`, so nothing in the app is
   type-checked. The generated `app/views/devise/**` fail with ~93 errors
   because Devise's fixed view helpers and URL helpers are untyped, and the
   per-mapping helpers (`currentUser`, `isUserSignedIn`, ...) are untyped in
   views and controllers.
2. `app/models/user.ts` declares `devise`, `skipConfirmationBang` and
   `lockAccessBang` by hand, and `app/controllers/application-controller.ts`
   declares `authenticateUserBang`, `currentUser` and `isUserSignedIn`: the
   model modules have no public types, the model type plugin cannot see a gem's
   class macro, and nothing types the per-mapping helpers.
3. `test/test-helper.ts` warms the schema cache itself: the test environment
   skips the boot warm, so Devise's synchronous `build_resource` builds an
   attribute-less record.

The documentation gap: `devise:install`'s README tells the user to write
`<%= notice %>`. In trails a flash type is an async getter, so the layout
writes `<%= await notice %>`. That spelling is a lasting trails difference
and stays; only the generator's README is wrong.

## Design

One story per gap. Each workaround story's acceptance criteria names what it
removes from `examples/twitter-clone`.

- `devise-view-helpers-untyped-in-app-views`: type Devise's fixed view
  helpers, URL helpers and template constants.
- `devise-per-mapping-helpers-untyped`: have `trails build` emit the helpers
  each `deviseFor` mapping defines, from `config/routes.ts`, into
  `.trails/routes-augmentation.d.ts`, on controllers and views. Removes the
  `ApplicationController` declarations and, landing after the previous story,
  `--no-check`.
- `devise-model-modules-have-no-public-types`: type `Base.devise` and export
  one interface per model module. The example's model replaces its instance
  `declare`s with an interface merge naming those interfaces.
- `model-type-plugin-registers-gem-class-macros`: a package declares its model
  macros in its `package.json` (`"trails": { "modelMacros": ... }`); the model
  type plugin finds them through the application's dependencies, as
  `Bundler.require` finds ports. Devise registers `devise`, Active Storage's
  `hasOneAttached` / `hasManyAttached` move onto it, and the example's model
  loses its interface merge.
- `test-env-leaves-schema-cache-cold-for-sync-new`: warm the schema cache for
  the test environment in trailties' test setup.
- `devise-install-readme-flash-snippet-needs-await`: fix the install README's
  flash snippet (the documentation gap).

### Vite and Tailwind

twitter-clone boots through rackup's Node handler and serves no client assets;
no example app uses `trailsPlugin({ server: true })`, which
`trails new --dev-server=in-process` generates. Three stories, in order:

- `twitter-clone-boots-through-vite-plugin-trails`: the in-process
  `vite.config.ts`, `bin/trails vite:install`, the Vite tags in the layout and
  a boot check.
- `twitter-clone-tailwind-through-vite`: `bin/trails css:install:tailwind`.
- `twitter-clone-tailwind-app-ui`: a full Tailwind UI (timeline with compose,
  profiles with follow, likes, the Devise pages) over HTML forms, with the
  JSON API unchanged.

Each runs the generator or task an application would, and commits its output.

## Non-goals

- **omniauthable:** needs an OmniAuth port, which is its own work.
- **Other example apps:** this RFC is scoped to the gaps twitter-clone found.
- **A synchronous flash:** `<%= await notice %>` stays; see Motivation.

## Alternatives considered

- **Leave the stories in their package RFCs (0309, 0357, 0297):** package RFC
  stories are never in the ready queue, and spread over three RFCs nothing
  shows they share one goal.
- **Hard-code `devise` in the model type plugin's walker:** the shape Active
  Storage has today; every gem port would add a case to the plugin.
- **An app-side config file listing model macros:** every app would repeat
  what the package already knows.

## Rollout

0. trails#11502 merges. Until then the example has none of the files these
   stories edit, so the RFC stays `draft` and no story is claimable.
1. `devise-view-helpers-untyped-in-app-views`,
   `devise-model-modules-have-no-public-types`,
   `test-env-leaves-schema-cache-cold-for-sync-new`,
   `devise-install-readme-flash-snippet-needs-await` (independent).
2. `devise-per-mapping-helpers-untyped` (after
   `devise-view-helpers-untyped-in-app-views`),
   `model-type-plugin-registers-gem-class-macros` (after
   `devise-model-modules-have-no-public-types`).
3. `twitter-clone-boots-through-vite-plugin-trails`, then
   `twitter-clone-tailwind-through-vite`, then `twitter-clone-tailwind-app-ui`
   (independent of phases 1-2).

## Verification

`examples/twitter-clone` builds with `trails build` (type checking on) and
holds none of the three workarounds: no `--no-check` in `package.json`, no
Devise `declare` line or interface merge in `app/models/user.ts` or
`app/controllers/application-controller.ts`, and no schema warm in
`test/test-helper.ts`. Its suite stays green. `devise:install`'s README shows
`<%= await notice %>`.

`bin/trails server` boots twitter-clone through `DevServer`, a page's
Tailwind classes resolve to rules in the served stylesheet, and compose,
follow and like work from the HTML UI, each checked by a test.

## Open questions

None. The one design decision, how the model type plugin discovers a
package's macros, is settled in Design (`package.json` `trails.modelMacros`).

## Changelog

- 2026-12-16: initial RFC; stories moved from 0309-devise, 0357-trailties and
  0297-activerecord-cli.
- 2026-12-16: review: prerequisite trails#11502 in Rollout; split
  `devise-per-mapping-helpers-untyped` out of the view-helpers story; flash
  reframed as a documentation gap; model-typing intermediate state and macro
  discovery decided; `est-loc` on every story.
- 2026-12-16: add the Vite in-process boot and Tailwind UI stories; package
  attribution on every story.
- 2026-12-30: superseded by RFC 0424. `devise-model-modules-have-no-public-types` landed here (trails#12045).
