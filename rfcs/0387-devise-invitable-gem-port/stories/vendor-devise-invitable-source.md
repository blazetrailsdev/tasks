---
title: "Vendor devise_invitable v3.1.0 as a vendor source"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-setup
packages: ["devise-invitable"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11727
claim: "2026-12-22T21:09:54Z"
assignee: "vendor-devise-invitable-source"
blocked-by: null
closed-reason: null
---

## Context

devise_invitable is not vendored: `vendor/sources.ts` has no
`devise_invitable` entry. RFC § Design 1 gives the entry; devise's own entry
in `vendor/sources.ts` (`name: "devise"`, `extraLibPaths` covering `app/`) is
the model.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `devise_invitable` at `ref: "v3.1.0"`
      (`https://github.com/scambra/devise_invitable.git`), package
      `devise-invitable`, lib/test paths as RFC § Design 1, with
      `compareApi` / `compareTests` off and an excluded reason naming
      `devise-invitable-package-setup`.
- [ ] `pnpm vendor:fetch` populates `vendor/devise_invitable/v3.1.0/` and
      `sources.lock.json` records SHA `63ae24b411b514ee34ae1fe21ec283cd840386ec`.
