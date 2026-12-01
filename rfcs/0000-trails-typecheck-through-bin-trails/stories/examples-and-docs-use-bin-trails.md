---
title: "Examples, guides and READMEs run bin/trails, never a trails-tsc bin"
status: draft
updated: 2026-11-30
rfc: "0000-trails-typecheck-through-bin-trails"
cluster: one-cli
packages: [trails-tsc, activerecord-cli, website]
deps: [trails-build-typechecks-and-builds-views-once]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

User-facing callers of the bins today:

- `examples/{twitter-clone,electron-writebook,browser-sqlite,react-native-notes}/package.json`
- `examples/homepage/scripts/check-hero.mjs`
- the trails-tsc and activerecord-cli package READMEs
- the website guides

## Acceptance criteria

- [ ] Every trails-app example runs `trails build` / `trails openapi`.
- [ ] react-native-notes and browser-sqlite are standalone-AR shaped and
      keep `trails-tsc`; their READMEs say why.
- [ ] Guides and package READMEs present `bin/trails` as the way to build
      and check, and `trails-tsc` only in the standalone-AR section.
- [ ] `trails-tsc-views` appears only in framework `build:templates` scripts
      and internal tests.
