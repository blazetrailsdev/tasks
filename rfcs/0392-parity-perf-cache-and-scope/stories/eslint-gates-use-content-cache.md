---
title: "eslint --cache (content strategy) for the rails-private, method-order and test-names gates"
status: in-progress
updated: 2026-12-18
rfc: "0392-parity-perf-cache-and-scope"
cluster: parity-perf-caching
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11554
claim: "2026-12-18T17:02:48Z"
assignee: "class-paths-residue-check-memoized-and-parallel"
blocked-by: null
closed-reason: null
---

## Context

The `rails-private` bg-gates task (`.github/workflows/ci.yml:2324`,
`eslint --no-inline-config --config packages/parity/eslint/rails-private-jsdoc.config.mjs packages`)
took 147s in run 50309740941. It, `method-order` and `test-names` lint every
file on every run. Their rules read generated manifests
(`rails-private-methods.json` and the other inputs those configs load), which
eslint's own cache does not see, so a plain `--cache` would replay a stale
verdict when only a manifest changes.

Supersedes the eslint half of `rails-comparison-critical-path-is-ts-api-and-eslint-excludes`
(`0127-fidelity-tooling-signals-and-hygiene`).

## Acceptance criteria

- [ ] Each of the three gates runs with `--cache --cache-strategy content` and a
      `--cache-location` whose path includes a hash of every manifest and config
      its rules read, so a manifest change starts a fresh cache.
- [ ] The cache persists on CI through `actions/cache` (saved on `main`,
      restored by prefix), and locally under the shared cache root.
- [ ] A warm `rails-private` run takes under 15s; a run after editing
      `rails-private-methods.json` re-lints everything. Both shown in the PR.
