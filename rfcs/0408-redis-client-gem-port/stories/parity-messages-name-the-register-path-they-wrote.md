---
title: "parity's messages name the register path they wrote in a one-gem repository"
status: done
updated: 2026-12-24
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11792
claim: "2026-12-24T11:14:34Z"
assignee: "parity-eslint-manifest-dir-is-per-config"
blocked-by: null
closed-reason: null
---

## Context

`parity` runs in a repository that is one gem (trails#11768), where registers sit in `parity/` at the root and not in `packages/<pkg>/parity/`. The files go to the right place, but some messages still print the trails path:

- `packages/parity/lib/api-compare/body-pins.ts:480`, `:493`, `:576` print `Wrote packages/*/parity/body-pins.json`.
- `packages/parity/lib/api-compare/lint-body-pins.ts:180` and `lint-bump-ledger.ts:124` name `packages/<pkg>/parity/body-pins.json`.
- `packages/parity/lib/api-compare/lint-call-mismatches.ts:206` (`BASELINE_LABEL`) and `:235` (`MARK_LABEL`) print in the `calls:reseed` output.
- The `api:build` output does the same.

`ROOT_PACKAGE_NAME` in `packages/parity/lib/api-compare/config.ts` is set only in a one-gem repository. This is tooling with no Rails counterpart.

## Acceptance criteria

- In a one-gem repository each of these messages names `parity/<file>`, the path the command wrote or read.
- In trails the messages do not change.
- `packages/parity/test/one-gem.test.ts` checks one of them.
