---
title: "The dead-port gate caches its parse per file and runs once per parity:changed"
status: in-progress
updated: 2026-12-30
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: trails#12047
claim: "2026-12-30T00:15:39Z"
assignee: "dead-port-gate-caches-its-parse-per-file"
blocked-by: null
closed-reason: null
---

## Context

`deadPorts` parses every source file of every package on each run (`packages/parity/lib/api-compare/lint-dead-ports.ts:495`, `factsOf`), whatever the package it judges. `parity changed` starts one `parity comparison --package <unit>` for each changed unit (`packages/parity/lib/changed.ts:252`), so the parse repeats for each. The `perRun` sharing of `stacksOf` (`packages/parity/lib/comparison.ts`) only applies when one command names several packages, as CI's does.

It is the most expensive gate: in 20 local `parity-changed.log` files (110 runs) its median was 99s and its maximum 196s, about a fifth of all gate time.

Profile of 2026-12-28, 5851 files on a loaded machine: reading and hashing them took under 5s; parsing 3253 of them took 40s of wall time and 19s of CPU; loading the same facts back from 8.3 MB of JSON took 0.3s.

## Acceptance criteria

- `factsOf` results are cached by file content in the shared cache (`packages/parity/lib/shared-cache.ts`), keyed also by the gate's own source, so a run parses only the files that changed.
- `parity changed` runs `dead-ports` once for all its units, on the manifests each unit left, or a measurement shows the cache makes that unnecessary.
- Findings are identical with a cold and a warm cache over the whole tree.
- The PR states the gate's time before and after.
