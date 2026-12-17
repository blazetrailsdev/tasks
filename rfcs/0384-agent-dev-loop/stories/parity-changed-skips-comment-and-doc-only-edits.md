---
title: "parity-changed-skips-comment-and-doc-only-edits"
status: done
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11536
claim: "2026-12-17T19:58:32Z"
assignee: "lint-rewritten-files-reports-eslint-crash-as-lint-errors"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:changed` runs a unit's whole gate stack for any changed file in its folder, even when the change cannot affect a gate:

- `unitsOf()` (`packages/parity/lib/changed.ts`) assigns a file that is neither source nor test, such as `packages/pagy/CLAUDE.md`, to every unit in its folder. `pre-push.ts` does not require that run: its `COMPARED_RE` covers only `lib/` and `test/`.
- A comment edit in `lib/` or `test/` changes the tree object, so the unit runs, and `isCurrent()` drops its recorded pass. In `ruby-compat` or `activesupport` (`GLOBAL_INPUTS`) it drops every unit's pass, and `parity:changed` also asks for `--full`.

The `CLAUDE.md` section moves are mostly this kind of edit. In trails#11517 at `e08953d8d6` (merge base `b8f669fe2e`), 229 changed files sit in 48 package or example folders:

| change                                                  | files |
| ------------------------------------------------------- | ----- |
| only a `<file>.md, "Heading"` citation inside a comment | 155   |
| Markdown                                                | 31    |
| other comment text, no kept tag or directive            | 6     |
| other comment text, with a kept tag or directive        | 2     |
| code, string literals included                          | 31    |
| other (added, deleted or not TypeScript)                | 4     |

28 of the 48 folders hold only the first three kinds. Skipping untagged comments and Markdown alone would free about 5 folders, because most citations sit in a comment that also has a kept tag or directive (`@internal`, `PERMANENT-SKIP:`). The citation rule is what makes this worthwhile.

Comments cannot be ignored wholesale: `extract-ts-api.ts`, `lint-detached-jsdoc-tags.ts`, `lint-missing-rails-call-reasons.ts`, `lint-inlined-from.ts` and the receipt audit read tags and their reasons.

## Acceptance criteria

- [ ] A changed file is inert when it is Markdown that no gate reads, or a modified TypeScript file whose code tokens equal the merge base's and whose comments differ only in (a) the file and heading of a Markdown citation, or (b) a comment that has no kept tag or directive on either side. String literals are code. An added, deleted or renamed TypeScript file is never inert.
- [ ] Kept tags and directives come from `KEPT_TAG_NAMES` and `DIRECTIVE_RE` in `packages/parity/eslint/no-freeform-comments.mjs`, not from a second list.
- [ ] The PR body lists each gate in `scripts/ci/scoped-comparison.sh`, plus the receipt audit and `naming-shape`, with what it reads from comments and whether a line shift can change its verdict. Anything a gate reads is not inert.
- [ ] A unit whose changed files are all inert is not run, and the output names it and says why. If every changed file is inert, the `whole Ruby manifest` and `naming-shape` steps do not run either. `reasons` and `legacy` still run. `--force` runs everything.
- [ ] An inert edit does not drop a recorded pass, its own unit's or, for an edit in `ruby-compat` or `activesupport`, any other unit's, and does not ask for `--full`.
- [ ] `pre-push.ts` uses the same function on the pushed commit, so a push with only inert changes in a package is accepted without a recorded pass for it.
- [ ] Tests cover: a citation rewrite inside a tagged comment (inert); an untagged comment edit (inert); a package `CLAUDE.md` edit (inert); adding, removing or rewording an `@inlinedFrom` or `@noRailsEquivalent` tag (not inert); a comment moved to another declaration (not inert if it has a kept tag); a string literal edit (not inert); and one unit with an inert and a code change (runs).

## Verification

- On a branch that only rewrites citations in three enrolled packages, `pnpm parity:changed` runs no scoped comparison, and the push is accepted.
- Replaying the trails#11517 diff, the units in the 28 inert-only folders are skipped. Give the wall time with and without `--force` in the PR body.
- For those skipped units, a `--force` run has the same gate verdicts as the merge base.

## Notes

CI's unscoped comparison still runs, so a wrong skip is caught there, later. The file counts come from a one-off script that parsed both sides with the TypeScript API; its citation pattern was approximate. RFC 0285 replaces this path at its cutover and should adopt the same rule.
