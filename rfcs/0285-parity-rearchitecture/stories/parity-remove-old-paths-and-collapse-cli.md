---
title: "Remove the old gate modules, `scoped-comparison.sh` and the script fan-out; collapse to one CLI"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: cutover
packages: [parity, scripts]
deps:
  - parity-cutover-ci-runs-the-new-runner
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

After cutover the old path is dead code: the per-gate modules under
`packages/parity/lib/api-compare/` and `test-compare/`, the manifests `ts-api.json` and
`rails-api.json`, `scripts/ci/scoped-comparison.sh`, the three cache layers, `build-freshness.ts`,
`scripts/rails-find/`, and the `:tighten` / `:report` / `:ci` / `:reseed` commands in
`packages/parity/lib/commands.ts`. The retirement mechanism for script names exists:
`packages/parity/lib/legacy-script-names.ts` and `lint-legacy-script-names.ts` (gate
`parity:legacy-names`).

## Acceptance criteria

- [ ] Precondition, checked in the PR body: one further week of zero diff after `parity-cutover-ci-runs-the-new-runner`, and a second dated operator line in the cutover record approving removal.
- [ ] `parity-next` becomes the `parity` bin's `check`, `report`, `tighten` and `explain` subcommands; the `parity-next` bin is removed.
- [ ] The retired `parity:*` script names are added to the legacy-names scan so a reintroduced reference reds, and `docs/parity-gates.md` and `CLAUDE.md`'s "Before you open the PR" are rewritten for the new commands in the same PR.
- [ ] `scripts/ci/scoped-comparison.sh`, the old gate modules, the old extractor entry points CI no longer calls, the mtime TS cache, the Ruby mtime gate's TS wrapper and `scripts/rails-find/` are deleted. The equivalence harness and the advisory job are deleted with them.
- [ ] The log parsers under `lib/sync-stats/` and the contract fixtures are kept: historic logs are still re-parsed.
- [ ] The ESLint rules that read generated manifests (`packages/parity/eslint/rails-private-jsdoc.mjs`, `rails-file-structure-method-order.mjs`, `unbacked-internal-needs-receipt.mjs`) still find their manifests at the same paths, written by the new engine.
- [ ] Every `stay` command in the RFC's disposition table still runs. `bump:dry-run` reads manifests from a directory it builds itself (`packages/parity/lib/bump-dry-run/dry-run.ts:202-203`, `:353-364`): either the extractor entry points it calls are kept, or that reader is ported; the PR body says which.
- [ ] The RFC's Verification greps hold: no gate module calls `createProgram` or reads `ts-api.json` or `rails-api.json`, and there is no `:tighten` / `:report` / `:ci` / `:reseed` root script.

## Definition of done

This is deletion; if it does not fit the LOC ceiling, ship one group of modules and file the rest with `pnpm tasks new`. Removing a `lib/sync-stats/parse-*.ts` module does not close this story and must not happen.

## Notes

Deleting TS code can surface call-gate rows elsewhere; run the full `parity check` before and after.
