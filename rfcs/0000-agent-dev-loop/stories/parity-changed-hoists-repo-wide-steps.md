---
title: "parity:changed runs repo-wide checks once per invocation"
status: ready
updated: 2026-12-16
rfc: "0000-agent-dev-loop"
cluster: parity-changed-speed
packages: [parity]
deps: []
deps-rfc: []
est-loc: 70
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`scripts/ci/scoped-comparison.sh` runs `class-paths.ts --check --package $pkg` (`:97`), the privates manifest (`:98`) and other whole-repo reads inside every scoped run. `parity:class-paths:check` had a median of 108s and p90 274s per run across 250 sessions.

## Acceptance criteria

- [ ] class-paths check, privates manifest, Ruby manifest and naming-shape run at most once per `parity:changed` invocation, covering all changed packages.
- [ ] A failure is still attributed to the package it concerns.
