---
title: "write-floors-raises-the-config-floors"
status: in-progress
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 110
priority: null
pr: trails#11929
claim: "2026-12-27T10:18:29Z"
assignee: "write-floors-raises-the-config-floors"
blocked-by: null
closed-reason: null
---

## Context

`report-and-floors` asked for `trails-parity --write-floors`, which raises the
`floors` block of `parity.config.ts` to the current shares. It was written for
trails#11903 and taken out to stay under the PR's LOC ceiling. That PR ships the
rest: `--min-<surface>` and `floors` for every surface (`floorsFor` and the
checks at the end of `main` in `packages/app-parity/lib/app-compare.ts`).

The working code and its tests are in commit `e25b668a3f` of that PR:
`packages/app-parity/lib/write-floors.ts` (`raiseFloors`, an edit of the config
text by its AST), `writeFloors` in `lib/app-compare.ts`, `configFile` on `App` in
`lib/load-config.ts`, and two tests in `test/cli.test.ts`. It has one bug the
review found: `floors: { ...SHARED }` is not seen as holding the shared floors, so
an appended `api: <score>` can lower one.

## Acceptance criteria

- `trails-parity --write-floors` raises each surface's floor in `parity.config.ts`
  to its current share, rounded down to one decimal, and adds the ones not written.
- It never lowers a floor. A spread in the config or in `floors` is refused, as is
  any other config or floor that is not a literal; the file is then left unchanged.
- The rest of the config text, comments included, is left as it was.
- `--json` and `--level` are refused with it, because they check no floor.
