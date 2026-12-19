---
title: "pr-scope.sh counts a rename's old path (--no-renames)"
status: in-progress
updated: 2026-12-19
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11579
claim: "2026-12-19T18:45:58Z"
assignee: "pr-scope-diff-counts-rename-old-path"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/pr-scope.sh` (final block) diffs with `git diff --name-only "$base"..."$head"`, which detects renames and drops the old path. `packages/parity/lib/inert.ts` `changesBetween` and the scoped comparison job (`.github/workflows/ci.yml`, trails#11573) use `--no-renames`, so a rename counts both paths. A package moved out of a folder is then missing from `promise_shards`, `sat_lanes` and `comparison_scope`. Found in review of trails#11573.

## Acceptance criteria

- [ ] `pr-scope.sh` diffs with `--no-renames`.
- [ ] `pr-scope.sh --self-test` covers a rename's old path (e.g. a file moved out of `packages/jwt/` scopes `jwt`).
