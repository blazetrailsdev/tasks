---
title: "vite-source-dir-other-than-app-javascript-is-autoloaded"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: ["vite-trails"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "vite-source-dir-other-than-app-javascript-is-autoloaded"
blocked-by: null
closed-reason: null
---

## Context

An app whose JavaScript lives in `app/frontend` (the gem's default `sourceCodeDir` when neither `app/javascript` nor `app/packs` exists, `vendor/vite_ruby/v3.11.1/vite_rails/lib/vite_rails/cli.rb:31-33`) fails to boot:

    Zeitwerk::NameError: expected file app/frontend/entrypoints/application.js to define constant Entrypoints::Application, but didn't

`vite_trails.set_source` (`packages/vite-trails/lib/engine.ts:55-61`; `vite_rails/engine.rb:37-40`) sets `app.config.javascriptPath` so that `paths["app"]`'s `exclude: ["assets", javascript_path]` (`packages/trailties/lib/engine/configuration.ts:43-47`; `vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb:79`) drops the directory. `paths` appears to be memoized before that initializer runs, so `app/frontend` stays an autoload root. Confirm that order first. Ruby never notices, because Zeitwerk loads only `.rb` files; trails' loader also loads `.js`.

Found on trails#11404 by `scripts/generated-app-smoke.sh`. A generated app has `app/javascript`, so it is not affected.

## Acceptance criteria

- An app with `sourceCodeDir: "app/frontend"` in `config/vite.json` and an `app/frontend/entrypoints/application.js` boots, with `app/frontend` not an autoload root.
- The same holds for another directory under `app/`, such as `app/packs`.
- A test boots such an app and fails before the change.
