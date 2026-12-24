---
title: "parity-node-builtins-and-barrel-import-rules-ship-in-the-plugin"
status: done
updated: 2026-12-24
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11792
claim: "2026-12-24T11:14:34Z"
assignee: "parity-eslint-manifest-dir-is-per-config"
blocked-by: null
closed-reason: null
---

## Context

`parity-port-wide-lint-rules-ship-in-the-plugin` moved seven rules into `packages/parity/eslint/`. Two stayed in root `eslint/` because each reads a file about trails' own packages:

- `eslint/no-node-builtins.mjs:84` imports `scripts/boot-graph/scc-map.json`, trails' map from each ruby-compat export to the subpath that owns it. The rule needs it only for its fix (`importSourceFor`).
- `eslint/no-bare-ruby-compat-import.mjs:5` reads `no-bare-ruby-compat-import.json` beside itself, the trails packages moved off the ruby-compat barrel, and matches only `packages/<dir>/lib` (`enrolledPackage`).

`configureParityPlugin` (`packages/parity/eslint/index.mjs`) seats the manifest directory of the repository that runs the rules; `manifestPath` (`packages/parity/eslint/manifest-dir.mjs`) resolves a file in it.

## Acceptance criteria

- `@blazetrails/parity/eslint` exports both rules, ids unchanged.
- `no-node-builtins` reads the map a field of `parity.config.ts` names, seated by `configureParityPlugin`. With none named, the rule still reports and its fix imports the ruby-compat barrel.
- `no-bare-ruby-compat-import` reads its list with `manifestPath`; no file means no package is enrolled. A repository that is one gem can enroll its root `lib/`.
- `pnpm lint` in trails reports the same findings as before.
