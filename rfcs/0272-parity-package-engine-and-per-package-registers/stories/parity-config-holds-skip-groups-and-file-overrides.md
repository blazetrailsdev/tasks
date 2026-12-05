---
title: "parity-config-holds-skip-groups-and-file-overrides"
status: closed
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: split premise withdrawn; ceiling lifted and the work shipped in trails#11141"
---

## Context

Split from `parity-config-holds-conventions-and-enrollment` (LOC ceiling).
That PR moved the five gate enrollment lists into `parity.config.ts`'s
`enrollment` and `PATH_SEGMENT_ALIASES` into `conventions.pathSegmentAliases`;
`packages/parity/lib/conventions.ts` re-exports them from the config.

Still in `packages/parity/lib/conventions.ts`: `RUBY_FILE_TS_OVERRIDES`
(~260 lines), `SKIP_GROUPS` (~100), `SCOPED_SKIP_GROUPS` (~1260, with its
reason constants). Moving them as text is ~3000 diff lines; land them as a
git rename (e.g. move the data into a file the config imports, keeping
similarity high) so the PR stays under the ceiling.

## Acceptance criteria

- The three tables are under `conventions` in the config;
  `@blazetrails/parity/conventions` keeps exporting them, resolved through it.
- `pnpm parity:api:conventions --check` green; CLAUDE.md's `SKIP_GROUPS` /
  `RUBY_FILE_TS_OVERRIDES` pointers name the config.
- Every gate reports the same counts.
