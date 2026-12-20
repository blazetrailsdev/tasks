---
title: "plan-mjs-diff-names-rename-old-path"
status: draft
updated: 2026-12-20
rfc: "0392-parity-perf-cache-and-scope"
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
closed-reason: null
---

## Context

`scripts/ci/plan.mjs:725` (`diffNames`) runs `git diff --name-only` without `--no-renames`. The `files` list at `plan.mjs:783` therefore drops a renamed file's old path, so e.g. `packages/<pkg>/src/x.ts` -> `docs/x.md` is classified `docs_only` and every gate is skipped. Found in review of trails#11614 (same fix applied to `pr-lanes.sh` / ci.yml `papers_affected`).

## Acceptance criteria

- [ ] The `files` diff at `plan.mjs:783` passes `--no-renames`.
- [ ] The `--diff-filter=ACMR` list at `plan.mjs:788` still lists only surviving paths (verify; with `--no-renames` the new path is `A`).
