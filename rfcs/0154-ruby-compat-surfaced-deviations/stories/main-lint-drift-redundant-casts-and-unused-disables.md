---
title: "main carries redundant type assertions and unused eslint-disable lines that full-tree lint --fix rewrites"
status: in-progress
updated: 2026-12-13
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11395
claim: "2026-12-13T14:30:11Z"
assignee: "fileutils-cp-r-and-ln-s-unported"
blocked-by: null
closed-reason: null
---

## Context

Found while running CLAUDE.md "Before you open the PR" step 7 (full-tree `pnpm lint --fix`) for trails#10998. On `main` (verified at `5820b7be75`, by `pnpm exec eslint <file>` with no `--fix`), 20 files carry `@typescript-eslint/no-unnecessary-type-assertion` warnings or unused `eslint-disable` directives. They are warnings, so the per-PR Lint job (changed files only) stays green, but every full-tree `--fix` run rewrites them into an unrelated diff the author then has to revert.

Files (none touched by trails#10998):

- `packages/ruby-compat/lib/psych.ts` (lines 243, 269, 287, 364, 400)
- `packages/ruby-compat/lib/psych/visitors/yaml-tree.ts` (190, 212, 243, 293, 319, 548, 552, 567)
- `packages/ruby-compat/test/kernel-catch.test.ts` (172), `kernel-catch.trails.test.ts`, `process-adapter.test.ts`, `psych.trails.test.ts`
- `packages/mail/lib/parsers/{address-lists,content-disposition,content-location,content-transfer-encoding,content-type,envelope-from,mime-version}-parser.ts` (`mime-version-parser.ts:36`)
- `packages/i18n/lib/backend/base.ts` (422, 582: unused `eslint-disable` for `blazetrails/ruby-compat-native-required`)
- `packages/mysql2/test/statement.test.ts` (311, 315, 319, 343, 347)
- `packages/solid-queue/lib/solid-queue.ts` (112)
- `packages/vite-assets/lib/cli.ts` (41)
- `packages/activesupport/lib/core-ext/object/with-options.ts`
- `packages/activesupport/test/testing/tagged-logging.trails.test.ts`
- `packages/actiontext/test/integration/controller-render.test.ts`

Trap: after `--fix` drops the casts, three `no-self-assign` ERRORS appear in ruby-compat and vite-assets (a statement of the form `x = x as T` becomes `x = x`). Those statements exist only to narrow a type, so the fix is to delete the statement or type the binding, not to keep the cast.

A single `pnpm lint --fix` also exhausts the 10 GB heap in `package.json`'s `lint` script on a 71-directory tree; the drift above was collected by running `eslint --fix` per top-level directory.

## Acceptance criteria

- `pnpm exec eslint` over the 20 files reports no `no-unnecessary-type-assertion` warning and no unused `eslint-disable` directive.
- No `no-self-assign` error is introduced: each self-assignment left by a dropped cast is removed or replaced by a typed binding.
- `pnpm typecheck` passes; no behavior change, no test edits beyond the dropped casts.
- If the list has grown by the time this is picked up, the same pass covers the new files (run eslint per top-level directory to find them).
