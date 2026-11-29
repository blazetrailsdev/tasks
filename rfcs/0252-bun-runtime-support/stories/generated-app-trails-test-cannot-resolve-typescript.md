---
title: "generated-app-trails-test-cannot-resolve-typescript"
status: in-progress
updated: 2026-11-29
rfc: "0252-bun-runtime-support"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 3
pr: trails#10909
claim: "2026-11-29T17:47:30Z"
assignee: "bun-sqlite-binds-whole-float-as-real"
blocked-by: null
closed-reason: null
---

## Context

In a generated app installed from packed tarballs (`scripts/bun-generated-app-smoke.sh`), `bin/trails test` fails under Node and Bun: `Cannot find package 'typescript' imported from @blazetrails/trailties/dist/test-unit/test-parser.js`. `typescript` is the app's devDependency, not resolvable from trailties under pnpm's strict layout (trailties `package.json` lists it as a peer/dev dependency only). The smoke runs `bun --bun run test` (vitest directly) instead.

## Acceptance criteria

- [ ] `bin/trails test` runs a generated app's suite under Node and Bun.
- [ ] `scripts/bun-generated-app-smoke.sh` runs `bun bin/trails test` in place of `bun --bun run test`.
