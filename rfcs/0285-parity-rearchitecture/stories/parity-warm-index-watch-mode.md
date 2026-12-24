---
title: "Optional: a warm-index watch mode for local runs"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: cutover
packages: [parity]
deps:
  - parity-remove-old-paths-and-collapse-cli
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

RFC § 6. With one process, one program and per-file shards, the remaining local cost is starting
the process and building the program. A long-lived process that keeps both warm and re-extracts a
changed file makes `parity check --changed` near-instant for an agent iterating on one method.

## Acceptance criteria

- [ ] `parity check --watch` keeps the program and index in memory, re-extracts changed files on save, and re-runs the affected gates.
- [ ] A second invocation of `parity check --changed` can reuse a running watcher for the same worktree, and falls back to a normal run when none is running or it is stale.
- [ ] The watcher never serves a result from a shard whose key no longer matches its file (tested by editing a file and its sibling `dist`).
- [ ] It measures and prints time-to-first-result warm against cold; the PR body records both.

## Definition of done

Optional: nothing depends on this story, and it is closed rather than carried if the measured gain is under 2×.
