---
title: "pagy: find trails-i18n in a Worker or Lambda bundle"
status: in-progress
updated: 2026-12-25
rfc: "0422-rails-i18n-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11857
claim: "2026-12-25T17:14:34Z"
assignee: "pagy-finds-trails-i18n-in-one-bundle-targets"
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#11843. From reading the code; no Worker or Lambda build was run.

`Calendar.localizeWithTrailsI18nGem` (`packages/pagy/lib/classes/calendar/calendar.ts:56-78`;
upstream `vendor/pagy/43.8.9/gem/lib/pagy/classes/calendar/calendar.rb:26-35`) finds
`@blazetrails/trails-i18n` with
`createRequire(import.meta.url).resolve("@blazetrails/trails-i18n/package.json")`, as RFC
§ Design 8 says. An application calls it from `config/initializers/pagy.ts`.

A one-bundle target (RFC § Design 7, trails#11833) has no `node_modules` at run time:

- At build time the lookup works. `buildAutoload` runs the initializers up to
  `setup_main_autoloader` (`packages/trails-tsc/lib/build-autoload.ts:86-92`), which is after
  `load_config_initializers` (`packages/trailties/lib/engine.ts:565`). So the locale modules
  are on `I18n.loadPath()`, and `writeBoot` and `applicationFiles` put them in the bundle.
- At run time the same initializer runs in the Worker or Lambda, where `resolve` has nothing
  to search. The `catch` raises `TrailsI18nLoadError`, "must be installed", for a package
  that is in the bundle.

## Acceptance criteria

- [ ] A `cloudflare-worker` and a `serverless-lambda` build of an application whose
      initializer awaits `Pagy.Calendar.localizeWithTrailsI18nGem("fr")` boot from a directory
      without the application, and a calendar month label is French. The test fails without
      the fix (`packages/vite-plugin-trails/test/build.trails.test.ts` is the model).
- [ ] A Node application still raises `Pagy.TrailsI18nLoadError`, naming the npm package, when
      the package is not installed.
- [ ] If the build above already works, close this story as `FALSIFIED:` with what was run.
