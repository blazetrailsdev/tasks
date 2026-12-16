---
title: "Repo-wide gates run once per scoped-comparison call"
status: ready
updated: 2026-12-16
rfc: "0000-agent-dev-loop"
cluster: parity-changed-speed
packages: [parity]
deps: [scoped-comparison-takes-a-package-set]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

The per-package spec in `scripts/ci/scoped-comparison.sh` includes `inlined` (`lint-inlined-from.ts`, which takes no `--package`), `class-paths` (`class-paths.ts --check --package $pkg`) and the `rails-private` eslint pass. `parity:class-paths:check` had a median of 108s per run across 250 sessions. Once a call takes a package set (`scoped-comparison-takes-a-package-set`), these should run once over the set.

## Acceptance criteria

- [ ] `inlined` runs once per call.
- [ ] `class-paths --check` and the `rails-private` eslint pass run once per call, over every package in the set (multiple `--package` flags or a union path list).
- [ ] A failure still names the package it concerns.
