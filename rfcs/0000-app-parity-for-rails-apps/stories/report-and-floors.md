---
title: "Unified report, JSON output and CI floors across surfaces"
status: draft
updated: 2026-11-29
rfc: "0000-app-parity-for-rails-apps"
cluster: parity-app-core
packages: [app-parity]
deps: [app-parity-package, models-macro-surface, schema-compare, gem-dependency-map]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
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
