---
title: "lib-root-marks-move-to-package-mark-files"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11174
claim: "2026-12-05T23:24:19Z"
assignee: "lib-root-marks-move-to-package-mark-files"
blocked-by: null
closed-reason: null
---

## Context

`per-package-mark-files` moved the nine `api-compare` gate marks into each
package's `packages/<pkg>/parity/<gate>-mark.json` (one file per gate per
package, operator ruling 2026-12-05), read and written through
`readPackageMarks` / `writePackageMarks` in
`packages/parity/lib/api-compare/baseline-json.ts`. Per that story's Notes, the
three lib-root marks were left for a second story:

- `packages/parity/lib/module-count-mark.json` (`module-count.ts:26`, read at
  `:120` against a `root`), keyed by `packages/<dir>` name.
- `packages/parity/lib/promise-count-mark.json` (`promise-count.ts:37`), keyed
  rule-major (`{ rule: { pkg: n } }`), with `scripts` / `website` / `parity`
  buckets, and `markAt(ref)` (`promise-count.ts:143-149`) reading the mark at
  the merge-base with `git ls-tree` / `git show`.
- `packages/parity/lib/import-cycles-mark.json` (`import-cycles.ts:51`), not a
  package mark: moves to the root `parity/` directory.

## Acceptance criteria

- module-count and promise-count marks are read and written through
  `readPackageMarks` / `writePackageMarks` (promise-count transposed to
  package-major at the boundary); `scripts`, `website` and any bucket no config
  package owns land in the root `parity/` directory.
- `import-cycles-mark.json` lives in the root `parity/` directory.
- `markAt(ref)` reads the new per-package files at `ref` and falls back to the
  pre-move `packages/parity/lib/promise-count-mark.json`, so the moving PR is
  held to the old marks.
- No `*-mark.json` remains under `packages/parity/lib`; every `:tighten` writes
  down only, to the new files; `parity:modules`, `parity:promises` and the
  import-cycle gate print the same counts before and after.
