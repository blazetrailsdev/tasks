---
title: "parity:changed runs scoped package comparisons in a bounded pool"
status: ready
updated: 2026-12-16
rfc: "0000-agent-dev-loop"
cluster: parity-changed-speed
packages: [parity]
deps: [parity-changed-hoists-repo-wide-steps]
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

Below the collapse threshold, scoped runs are still serial (`changed.ts` `main`, `for (const step of steps(...))`).

## Acceptance criteria

- [ ] Scoped runs execute in a pool (default 3; env override), with output buffered and printed per package in order.
- [ ] No two runs write the same manifest file concurrently (verify against `scoped-comparison.sh` outputs; isolate per-package output paths if needed).
