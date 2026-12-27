---
title: "Pages path filter misses the engine views the playground bundles"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11847, which aligned `pages.yml` `paths` with what the site build compiles and reads. #11835, merged in from main during that review, gave the playground build one more input.

- `packages/browser-runtime/vite.ts:124-128`: `ENGINE_FILES` globs `app/views/**/*.tse` in each engine package a starter lists, and `trailsStarters` (`:156`, call at `:208`) bundles the views it finds.
- `.github/workflows/pages.yml` `on.push.paths` covers `packages/*/lib/**`, manifests, tsconfigs, `typedoc.json` and READMEs, but not `packages/*/app/**`.
- `packages/website/scripts/package-projects.test.ts`, test "include what the build runs or reads outside those projects", lists inputs by hand and names no engine view, so it does not catch this.

A merge that changes only an engine's view, such as `packages/turbo/app/views/layouts/turbo_rails/frame.html.tse` or one under `packages/actiontext/app/views/`, does not redeploy the site. The playground keeps the old view until another merge triggers Pages.

## Acceptance criteria

- `pages.yml` `paths` includes `packages/*/app/**`.
- The test above includes an engine view, and fails when that pattern is removed from `paths`.
