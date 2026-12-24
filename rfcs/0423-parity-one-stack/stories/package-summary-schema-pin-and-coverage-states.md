---
title: "`package-summary` says whether a package is enrolled, not enrolled or not run, per gate"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: stats
packages: [parity, website]
deps:
  - parity-stats-contract-fixtures-and-summary-shape
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11825
claim: "2026-12-24T22:14:58Z"
assignee: "class-paths-local-regen-drops-new-modules"
blocked-by: null
closed-reason: null
---

## Context

Trailmap's package pages read `package-summary.json` (RFC 0222;
`packages/website/src/lib/parity.ts:26`). Its `marks` are plain numbers
(`packages/parity/lib/package-summary.ts:107-114`): a package outside a gate's enrollment list reads
`0` for `callMismatchesExclude`, `callArgsBaseline`, `rubyCompatBaseline` and `sends`, the same as a
package that is enrolled and clean. `params` and `predicates` are `null` without api-compare output
(`:115-116`, and the header comment at `:25-26`), which a local run after a scoped compare also
produces.

## Acceptance criteria

- [ ] `PackageSummary` gains an additive `coverage` field: per gate, one of `enrolled`, `not-enrolled` or `not-run`, with the enrollment list's name where one applies. Existing fields keep their names, types and meanings.
- [ ] The committed schema from the contract story is extended, not replaced; the shape snapshot test shows only additions.
- [ ] The summary records the scope of the outputs it read, and `pnpm parity:packages` refuses (non-zero, with the reason) to write a summary from scoped outputs unless `--allow-scoped` is passed, in which case the file says `scope: "scoped"`.
- [ ] `packages/website/src/lib/parity.ts` reads the new field and the site's package page shows `not enrolled` or `not run` where it showed `0` or blank; its test covers the three states.
- [ ] A trailmap-repo story is filed for the same display change there, with the field's schema in its body.

## Definition of done

Changing an existing field's type (for example making a `marks` number nullable) does not close this story; the change is additive.
