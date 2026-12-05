---
title: "call-mismatches-exclude and -unreviewed shards live in packages/<pkg>/parity/"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: registers
packages: [parity]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11147
claim: "2026-12-05T09:24:17Z"
assignee: "parity-eslint-rules-export-as-a-plugin"
blocked-by: null
closed-reason: null
---

## Context

`BASELINE_DIR` is `path.join(SCRIPT_DIR, "call-mismatches-exclude")`
(`packages/parity/lib/api-compare/lint-call-mismatches.ts:197`), and the
unreviewed marks sit beside it in `call-mismatches-unreviewed/`. Both trees
are already sharded by package directory (`activerecord/`, `activesupport/`,
`actionview/`, `trailties/`, `activerecord-test-support/`), so this is the
most mechanical register to move. `packages/parity/lib/api-compare/build.ts:107`
and `packages/parity/lib/package-summary.ts:521` also read the tree, as do
`test/api-compare/baseline-json.test.ts` and `lint-call-mismatches.test.ts`.

## Acceptance criteria

- [ ] Each `<pkg>/` shard directory is at
      `packages/<pkg>/parity/call-mismatches-exclude/` and
      `…/call-mismatches-unreviewed/`, rows unchanged.
- [ ] `loadSplitBaseline` / `loadMarks` take the list of package register
      directories and no reader names `packages/parity/lib/api-compare/call-mismatches-*`.
- [ ] `pnpm parity:api:calls`, `:calls:args` and their `:tighten` commands
      report the same row counts as before, and tighten writes to the new path.
- [ ] `baseline-json.test.ts` still checks every shard for canonical form.

## Definition of done

A row added, dropped or re-reasoned in this PR does not close the story: the
diff is renames plus reader changes.
