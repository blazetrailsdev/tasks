---
title: "parity:changed ends with each failing gate, its first rows and its rerun command"
status: in-progress
updated: 2026-12-22
rfc: "0403-agent-dev-loop-round-2"
cluster: gate-feedback
packages: [parity]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11730
claim: "2026-12-22T23:33:16Z"
assignee: "parity-changed-ends-with-the-failing-gate"
blocked-by: null
---

## Context

A failed `parity:changed` ends with `parity:changed: FAILED for <unit>` and the manifest directory (`packages/parity/lib/changed.ts`, end of `main`). The cause is further up, mixed with the output of about 20 gates and followed by "skipped because compare failed" errors. The unscoped `naming-shape` line just above lists every package name.

Agents pipe the command through `tail`, so they see only that ending. Of 110 failed results in the sample, 76 were followed by a search of a log, and 43 by an immediate rerun (45 minutes).

## Acceptance criteria

- [ ] A failed run's last lines name, for each unit, every gate that failed, its first five failing rows, and the command that reruns only that gate.
- [ ] A gate skipped because an earlier one failed is counted, not listed as a failure.
- [ ] The full output is kept in a file, and the summary prints its path.
- [ ] A passing run ends with `parity:changed: OK (...)`, and `naming-shape` with nothing to report prints a count instead of every package name.
- [ ] `tail -15` of a failed one-unit run shows the cause. A test covers it.
