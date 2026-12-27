---
title: "CI boots an app made by the Inertia generators"
status: done
updated: 2026-12-27
rfc: "0282-inertia-rails-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11953
claim: "2026-12-27T18:38:33Z"
assignee: "inertia-generated-app-boots-in-ci"
blocked-by: null
closed-reason: null
---

## Context

No CI job runs the app that `inertia:install` and the Inertia scaffold produce. The generator tests in `packages/inertia/test/generators/` compare the written files. For trails#11896 the React, Vue with Tailwind and Svelte apps were booted by hand under `bin/dev` in a headless browser: the example page rendered, and create, edit and destroy worked. The generator edits files other packages own (`packages/inertia/lib/generators/inertia/install/install-generator.ts:171-183` patches `vite.config.ts`), so a change to the `trails new` templates can break the result with every test still green.

`scripts/generated-app-smoke.sh` already packs the packages, generates an app and boots it, but it does not install Inertia. `GENERATORS_RE` (`scripts/ci/plan.mjs:82`) runs it only for `packages/trailties/` and the script itself.

## Acceptance criteria

- [ ] CI generates an app, runs `inertia:install` for at least one framework plus an Inertia scaffold, and boots it from the packed packages.
- [ ] It checks that the example page renders in a browser and that the scaffold can create, edit and destroy a record.
- [ ] It runs when `packages/inertia/`, `packages/vite-trails/` or the `trails new` templates change.
