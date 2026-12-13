---
title: "generated-layout-type-checks-with-vite-tag-helpers"
status: in-progress
updated: 2026-12-13
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11404
claim: "2026-12-13T21:55:57Z"
assignee: "generated-layout-type-checks-with-vite-tag-helpers"
blocked-by: null
closed-reason: null
---

## Context

In a generated app that has run `vite:install`, `bin/trails build` fails its type check on the generated layout:

    app/views/layouts/application.html.tse(22,15): error TS2349: This expression is not callable.
      Type 'never' has no call signatures.
      in <%= await viteClientTag() %>

and the same for `viteJavascriptTag`. `ViteTrails::Engine` mixes `TagHelpers` into `ActionView::Base` from an `on_load` hook (`vendor/vite_ruby/v3.11.1/vite_rails/lib/vite_rails/engine.rb:10-18`; `packages/vite-trails/lib/engine.ts`), so the page renders at run time. The port declares the mixin by augmenting `Base` in `packages/vite-trails/lib/engine.ts`, but no file in the generated app's program imports `@blazetrails/vite-trails`, so TypeScript does not see it. `trails-tsc`'s `templateScope` (`packages/trails-tsc/lib/build-views.ts`) does not add it either.

`view-type-includes-engine-helpers` (done) covers helpers installed through `helper Engine.helpers`, not a module included by `on_load(:action_view)`.

## Acceptance criteria

- A freshly generated app type-checks with `bin/trails build` after `vite:install`, with `viteClientTag` and `viteJavascriptTag` in its layout.
- `scripts/generated-app-smoke.sh` asserts it after its `vite:install` step.
