---
title: "skip-javascript-app-serves-its-layout-stylesheet"
status: in-progress
updated: 2026-12-30
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12090
claim: "2026-12-30T20:33:03Z"
assignee: "generated-app-passes-its-own-prettier-check"
blocked-by: null
closed-reason: null
---

## Context

RFC 0468's PR made `@blazetrails/vite-trails` serve what a layout or a view links from `app/assets` (`packages/vite-trails/lib/assets.ts`), which is propshaft's part in Rails. An app made with `trails new --skip-javascript` does not depend on `@blazetrails/vite-trails` (`packages/trailties/lib/generators/app-base.ts`, `javascriptPackageEntry` returns early for `skipJavascript`), so its layout's `stylesheetLinkTag("application")` still answers 404 and `bin/trails assets:precompile`, which the generated `Dockerfile` runs, is not a task there.

In Rails the two are separate: `asset_pipeline_gemfile_entry` adds propshaft unless `--skip-asset-pipeline` (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/app_base.rb`), and `--skip-javascript` drops only the JavaScript gems, so the stylesheet is served.

## Acceptance criteria

- [ ] In a fresh `trails new --skip-javascript` app, the stylesheet the layout links is served in development and, after `assets:precompile`, in production.
- [ ] `docker build` of that app's `Dockerfile` reaches its `assets:precompile` step without an unknown task.
- [ ] An app made with `--skip-asset-pipeline` still gets neither.
