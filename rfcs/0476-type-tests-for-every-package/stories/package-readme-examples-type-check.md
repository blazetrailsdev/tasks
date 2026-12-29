---
title: "Package README examples type-check in CI"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: gates
packages: ["scripts"]
deps: ["type-tests-with-a-model-run-under-trails-tsc"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:54Z"
assignee: "package-readme-examples-type-check"
blocked-by: null
closed-reason: null
---

## Context

46 published packages have `ts` or `typescript` blocks in their README. The README is a package's page on npm. `scripts/guides-typecheck/check.ts` compiles every such block, but it reads only `packages/website/docs/guides` (`GUIDES_DIR`), so a README example can name a method that does not exist.

The READMEs hold about 200 blocks. About 10 do not parse alone, and about 110 more have no `import`, so many use names nothing declares. 12 READMEs show a class with a static block or a model, which plain `tsc` cannot fully type. The RFC ("Checking README examples") settles the rules. This story is the checker; the fixes are stories it files.

## Acceptance criteria

- `pnpm guides:typecheck` also compiles the `ts` and `typescript` blocks of every published package's `README.md`, and an error names the README and line.
- README blocks do not get the guides' `any` preamble. A hidden `<!-- typecheck:setup … -->` comment before a block supplies its declarations.
- `<!-- typecheck:skip -->` works there as it does in a guide, for a block that does not parse alone or is wrong on purpose, such as the `// WRONG` one in `packages/pundit/README.md`.
- A block that declares a model is checked with `trails-tsc`.
- `parity/readme-typecheck-pending.json` lists the READMEs that fail. The check fails for a listed README that passes, and `pnpm parity:marks` fails when a name is added.
- The PR author files stories in this RFC that cover every README on the list, sized from the error counts. A fault in a package's types is fixed there, not hidden by a skip.
- CI runs the check when a package's README changes.
- The PR body says how many blocks were checked, how many failed, and how many are skipped.
