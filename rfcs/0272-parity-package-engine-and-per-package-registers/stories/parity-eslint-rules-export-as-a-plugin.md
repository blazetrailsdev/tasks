---
title: "The parity ESLint rules are one plugin export of @blazetrails/parity"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: package
packages: [parity]
deps: [parity-config-file-holds-packages-and-sources]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11147
claim: "2026-12-05T09:24:17Z"
assignee: "parity-eslint-rules-export-as-a-plugin"
blocked-by: null
closed-reason: null
---

## Context

The rules that read parity data live in `packages/parity/eslint/`; the rest
stay in `eslint/`. `eslint.config.mjs` imports each rule file by path and
registers it under the `blazetrails` plugin by hand, and the manifests they
read (`rails-private-methods.json`, `rails-test-names.json`,
`rails-file-structure-method-order.json`, …) are written beside the rules
by `scripts/build-rails-*-manifest.ts`.

## Acceptance criteria

- [ ] `@blazetrails/parity/eslint` exports a plugin object with every rule in
      `packages/parity/eslint/`; `eslint.config.mjs` imports that one object.
- [ ] Manifest paths come from the parity config, not from `__dirname`.
- [ ] Rule ids are unchanged, so no `eslint-disable` or count mark moves.
- [ ] `pnpm lint` reports the same findings on the full tree.
