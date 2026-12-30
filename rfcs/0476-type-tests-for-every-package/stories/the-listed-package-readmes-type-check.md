---
title: "The READMEs still on the pending list type-check"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: gates
packages:
  ["activerecord", "activerecord-cli", "app-parity", "paper-trail", "pundit", "strong-migrations"]
deps: ["package-readme-examples-type-check"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12075
claim: "2026-12-30T16:48:36Z"
assignee: "the-listed-package-readmes-type-check"
blocked-by: null
closed-reason: null
---

## Context

`parity/readme-typecheck-pending.json` lists seven READMEs whose `ts` blocks do not compile (`pnpm readmes:typecheck --all` prints the errors): strong-migrations 138, pundit 30, devise-two-factor 27, paper-trail 25, activerecord 18, activerecord-cli 7, app-parity 7. Most errors are a name the block never declares, which a `<!-- typecheck:setup … -->` comment fixes (`scripts/guides-typecheck/README.md`). `packages/strong-migrations/README.md` shows method bodies outside a class. `packages/activerecord-cli/README.md:228` imports `DatabaseTasks` from `@blazetrails/activerecord`, which does not export it. `devise-two-factor` belongs to `type-tests-for-the-devise-extensions`.

## Acceptance criteria

- The other six READMEs leave the list.
- An example that shows a wrong type or a missing export is fixed in the package, not skipped.
- `<!-- typecheck:skip -->` is only on a block that does not parse alone, that is wrong on purpose, or that imports an app's file.
