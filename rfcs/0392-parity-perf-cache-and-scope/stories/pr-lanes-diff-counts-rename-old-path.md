---
title: "pr-lanes-diff-counts-rename-old-path"
status: in-progress
updated: 2026-12-20
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11614
claim: "2026-12-20T10:20:50Z"
assignee: "pr-lanes-diff-counts-rename-old-path"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/pr-lanes.sh:41` (`parity_inputs`) and `.github/workflows/ci.yml:161` (`papers_affected`) diff with `git diff --name-only` without `--no-renames`, so a file renamed out of a matched path drops its old path and the lane is skipped. `scripts/ci/pr-scope.sh` was converged in trails#11579. Found in review of trails#11579.

## Acceptance criteria

- [ ] `pr-lanes.sh` `parity_inputs` diffs with `--no-renames`.
- [ ] `ci.yml` `papers_affected` diffs with `--no-renames`.
