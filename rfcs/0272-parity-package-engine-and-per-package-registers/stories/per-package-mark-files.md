---
title: "Every gate mark is a key in packages/<pkg>/parity/marks.json"
status: done
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: registers
packages: [parity]
deps: []
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11160
claim: "2026-12-05T16:09:19Z"
assignee: "parity-conventions-engine-takes-loaded-conventions"
blocked-by: null
closed-reason: null
---

## Context

Thirteen mark files hold one number per package per gate. Under
`packages/parity/lib/api-compare/`: `extra-surface-mark.json` and
`extra-surface-internal-mark.json` (`extra-surface-mark.ts:119,134`),
`param-name-mark.json` (`param-name-mark.ts:29`), `predicate-kind-mark.json`
(`lint-predicate-kinds.ts:35`), `arm-throw-mark.json` (`arm-throw-mark.ts:45`),
`ambiguous-parent-mark.json` (`lint-ambiguous-parents.ts:26`),
`unexported-mark.json` (`lint-unexported.ts:42`), `block-param-mark.json`
(`lint-block-params.ts:42`), `returns-block-mark.json`
(`report-void-returns.ts:178`). At the lib root: `module-count-mark.json`
(`module-count.ts:23`), `promise-count-mark.json` (`promise-count.ts:34`) and
`import-cycles-mark.json` (`import-cycles.ts:49`). Each gate has its own
loader, its own `:tighten` writer and, for `promise-count`, a `markAt(ref)`
that reads the mark at the merge-base (`promise-count.ts:140`).

The RFC leaves one question open: one `marks.json` per package, or one file
per gate per package. Do not start until it is answered.

## Acceptance criteria

- [ ] One shared reader and one shared writer for a package mark; each gate
      calls them with its gate key and keeps its only-shrink check.
- [ ] No `*-mark.json` remains under `packages/parity/lib`. Buckets that are
      not a package (`scripts`, `website`, the import-cycle mark) are in the
      root `parity/` directory.
- [ ] Every `:tighten` command writes down only, to the new file.
- [ ] A base-tree read falls back to the pre-move path, so this PR is itself
      held to the old marks.
- [ ] Every gate prints the same counts before and after.

## Notes

If this exceeds the LOC ceiling, ship the shared reader plus the
`api-compare` marks and file the three lib-root marks as a second story.
