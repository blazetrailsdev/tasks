---
title: "Playground smoke: an engine's classes reload in a built bundle"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps:
  - playground-boots-devise
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11916
claim: "2026-12-27T01:38:27Z"
assignee: "devise-gallery-demo-lock-lookup-under-demo"
blocked-by: null
closed-reason: null
---

## Context

trails#11835 seats a starter's gem engines in the tab. In a built bundle, an engine file that
another entry imports is a facade over a shared chunk, so re-importing it returned the old
classes. `packages/browser-runtime/lib/engines.ts:62` (`engineModule`) now fetches the file's
own chunk again with `&chunk`.

The smoke covers this for `config/routes.js` only
(`packages/website/playground/scripts/smoke.mjs:1841`). No starter had an engine whose classes
reload: Turbo's app constants are defined by its index, so zeitwerk does not manage them.
Devise's controllers do reload. A temporary Devise app in a production bundle showed its pages
picking up an edited `ApplicationController` with the fix and failing without it, but nothing
committed checks that.

Rails reloads an engine's `app/` classes with the application's, because the engine's
eager-load paths go to the main autoloader
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine.rb`, `initializer :set_autoload_paths`).

Needs the Devise starter from `playground-boots-devise`.

## Acceptance criteria

- [ ] A smoke step on the Devise starter edits `ApplicationController`, and a Devise page
      shows the edit without a full restart.
- [ ] The step runs against both the dev server and a built bundle.
- [ ] The step fails on a built bundle when `engineModule` does not re-fetch the chunk.
