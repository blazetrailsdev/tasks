---
title: "Unified report, JSON output and CI floors across surfaces"
status: in-progress
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: parity-app-core
packages: [app-parity]
deps: [app-parity-package, models-macro-surface, schema-compare, gem-dependency-map]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11903
claim: "2026-12-26T20:39:39Z"
assignee: "port-scaffold"
blocked-by: null
closed-reason: null
---

## Context

Each surface prints its own table. A user wants one summary and a CI gate.

## Acceptance criteria

- [ ] `trails-parity` runs every surface enabled in `parity.config.ts` and prints a summary (one line per surface: matched/total, %), then per-surface detail with `--missing`.
- [ ] `--json` emits one versioned document (`schemaVersion: 1`) with every surface.
- [ ] `--min-<surface> <pct>` and a `floors` block in config fail the run (exit 1) below the floor; `--write-floors` raises floors to current, never lowers them.
- [ ] `--surface <name>` runs one surface.
