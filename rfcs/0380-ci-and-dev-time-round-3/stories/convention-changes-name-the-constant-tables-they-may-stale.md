---
title: "A convention or parity config change names the constant tables it may leave stale"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11428
claim: "2026-12-14T14:27:47Z"
assignee: "convention-changes-name-the-constant-tables-they-may-stale"
blocked-by: null
closed-reason: null
---

## Context

The pre-commit hook runs `parity staged` (`packages/parity/lib/staged.ts`, trails#11418), which regenerates and stages the generated files a commit's inputs feed. One input is left to CI, and the hook does not say so: a change to the convention tables (`packages/parity/lib/conventions.ts`, `parity/conventions.ts`), a `parity.config.ts` or `vendor/sources.ts` can move rows in every package's constant table and in `constant-residue.json`. `plan()` regenerates only `docs/ruby-ts-conventions.md` and the papers files for these. Rewriting every package's tables takes one to three minutes, too long for a commit, so a stale table first shows as a red CI step.

The pre-push hook (`packages/parity/lib/pre-push.ts`) already names what only CI checks for directories compared under other names; it says nothing about this input.

## Acceptance criteria

- A commit that changes one of these inputs prints that constant tables may be stale and names the command that rewrites them (`pnpm parity:api`, then `pnpm parity:class-paths --record`), or the push is held until that has run on the pushed content.
- The commit itself does not run the repo-wide regeneration.
- A test of `plan` covers a convention-table change and a `parity.config.ts` change.
