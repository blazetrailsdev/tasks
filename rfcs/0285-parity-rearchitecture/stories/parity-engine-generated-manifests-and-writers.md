---
title: "New engine: the generated ESLint manifests and the register writers"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-engine-pins-ledger-and-class-paths
  - parity-engine-tag-and-receipt-gates
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Some commands write files other tools read, rather than gate. Three ESLint rules read generated
manifests: `packages/parity/eslint/rails-private-jsdoc.mjs` and `unbacked-internal-needs-receipt.mjs`
read the privates manifest `build-rails-privates-manifest.ts` writes (from `rails-api.json`, `:234`),
and `rails-file-structure-method-order.mjs` reads the one `build-rails-file-structure-manifest.ts`
writes (`:82`). CI builds both in the comparison job (`.github/workflows/ci.yml:2554-2557`) and the
scoped stack builds the first (`scripts/ci/scoped-comparison.sh:80-81`). Three more commands write
committed registers: `body-pins.ts --pin` / `--pin-all` (`packages/parity/lib/commands.ts:130-134`),
the class-path generator (`:124`) and `lint-inlined-from.ts --fix` (`:127`).

The removal story deletes the old builders, so the new engine must write the same files first.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] The new engine writes the privates manifest, the deprecated-methods manifest and the file-structure manifest from the index, at the paths and in the format the three ESLint rules read today; `diff` against the old builders' output on the full repo is empty.
- [ ] `parity-next` gains the pin writer (`--pin <ruby-file>`, `--pin-all`) and the class-path generator as runner `fix` actions; each produces the bytes the old command produces on a copy of the real registers.
- [ ] The equivalence harness compares these files byte for byte and reports them on the scoreboard as their own rows.
- [ ] No ESLint rule and no old builder is edited.

## Definition of done

Changing a manifest's format or path to suit the new engine does not close this story.
