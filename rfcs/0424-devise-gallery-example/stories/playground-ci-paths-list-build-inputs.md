---
title: "CI path filters: run the site and playground jobs when what they build from changes"
status: in-progress
updated: 2026-12-27
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11916
claim: "2026-12-27T01:38:27Z"
assignee: "devise-gallery-demo-lock-lookup-under-demo"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11884. No Rails counterpart: this is CI configuration.

`playground:templates` in `packages/website/package.json` runs `scripts/build-templates.mjs`,
which writes the templates and data files the playground's bundle reads. `playground:build`,
`playground:dev` and `playground:smoke` all run it. Three workflows run one of those scripts,
and none of their `paths` filters lists the script:

- `.github/workflows/pages.yml:25` lists `scripts/generate-tzinfo-data.ts`, but not this one.
- `.github/workflows/website-preview.yml:6-18`
- `.github/workflows/playground.yml:6-17`

So a pull request that changes only that script runs neither the preview nor the smoke, and a
push of it to main does not deploy.

`.github/workflows/playground.yml:9` also lists `examples/browser-sqlite/**` but not
`examples/devise-gallery/**`, which the smoke now boots (`scripts/smoke-devise.mjs`). A pull
request that changes only the gallery does not run its smoke.

## Acceptance criteria

- [ ] `scripts/build-templates.mjs` is in the `paths` of `pages.yml`, `website-preview.yml` and
      `playground.yml`.
- [ ] `examples/devise-gallery/**` is in the `paths` of `playground.yml`.
- [ ] `pnpm guards` passes.
