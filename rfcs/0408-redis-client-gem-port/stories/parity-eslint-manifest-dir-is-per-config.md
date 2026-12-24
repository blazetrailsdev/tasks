---
title: "Two ESLint configs in one process each read their own parity manifests"
status: done
updated: 2026-12-24
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11792
claim: "2026-12-24T11:14:34Z"
assignee: "parity-eslint-manifest-dir-is-per-config"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/eslint/manifest-dir.mjs` keeps the manifest directory in one module-level variable (`manifestDir`, set by `setManifestDir`). `configureParityPlugin` in `packages/parity/eslint/index.mjs` seats it when an ESLint config loads. ESLint loads the nearest config for each file, so a tree with two configs that both call `configureParityPlugin` ends up with whichever loaded last, for every file in the process.

This happened in trails#11768. A fixture's own `eslint.config.mjs` was loaded by `eslint .` and pointed the rules at a directory with no manifests. `rails-arel-tosql` then reported `packages/arel/lib/nodes/node.ts` and `packages/arel/lib/tree-manager.ts` wrongly. A rule that treats a missing manifest as "nothing to check" would have gone quiet instead. The fixture config was renamed to `one-gem.eslint.mjs`, which avoids the clash but leaves the shared variable.

It only shows when both configs load in one process: linting `packages/arel` and the fixture by explicit path was clean, and `eslint .` with ignore patterns was not.

This is tooling with no Rails counterpart.

## Acceptance criteria

- Two ESLint configs in one process, each calling `configureParityPlugin` with its own root, each lint their files against their own manifests. If ESLint's API does not allow that, the second call with a different directory throws and names both directories.
- A test loads two such configs in one process and fails on the current code.
- `pnpm lint` in trails reports the same findings as before.
