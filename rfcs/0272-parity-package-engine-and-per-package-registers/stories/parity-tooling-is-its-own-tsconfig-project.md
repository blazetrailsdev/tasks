---
title: "packages/parity typechecks as its own project, not inside scripts/tsconfig.json"
status: in-progress
updated: 2026-12-04
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: package
packages: [parity]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11083
claim: "2026-12-04T04:16:26Z"
assignee: "bump-ledger-moves-beside-its-vendored-source"
blocked-by: null
closed-reason: null
---

## Context

The move left `packages/parity/lib/**` and `test/**` in the `include` of
`scripts/tsconfig.json`, because the two trees import each other:
`scripts/build-rails-*-manifest.ts` import the parity comparers, and parity
files import `scripts/` helpers. A composite project cannot hold a cycle.
The code also became ESM (`"type": "module"` in
`packages/parity/package.json`) where `api-compare` and `test-compare` had
run as CommonJS under tsx.

## Acceptance criteria

- [ ] `packages/parity/tsconfig.json` exists and is a reference of the root
      build; `scripts/tsconfig.json` no longer includes `../packages/parity`.
- [ ] No file under `packages/parity` imports from `scripts/` by relative
      path. What parity needed from `scripts/` has moved into the package or
      is passed in.
- [ ] `pnpm typecheck` is green.
