---
title: "parity.config.ts names the compared packages and the vendored sources"
status: in-progress
updated: 2026-12-04
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: config
packages: [parity]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11122
claim: "2026-12-04T22:41:28Z"
assignee: "autolink-parity-enrollment"
blocked-by: null
closed-reason: null
---

## Context

The engine hard-codes what it compares. `MANIFEST_PACKAGES`
(`packages/parity/lib/api-compare/config.ts:209`) lists the trails packages
and the code beside it maps each to a Ruby root; `test-compare` has its own
package table; and the vendored source versions come from an import of
`vendor/sources.ts`. The RFC § "The config file" settles the shape: one
root `parity.config.ts` default-exporting `defineParityConfig({ … })`.

## Acceptance criteria

- [ ] `@blazetrails/parity` exports `defineParityConfig` and a loader that
      finds `parity.config.ts` by walking up from the working directory.
- [ ] `parity.config.ts` at the repository root holds `sources` and
      `packages` (Ruby root, TS root, Ruby namespaces, register directory);
      `api-compare/config.ts` and `test-compare` read them and declare no
      package list of their own.
- [ ] A fixture repository under `packages/parity/test/` with a two-file
      Ruby source and its own config runs the API comparer green.
- [ ] `pnpm parity:api` and `pnpm parity:test` numbers are unchanged.
