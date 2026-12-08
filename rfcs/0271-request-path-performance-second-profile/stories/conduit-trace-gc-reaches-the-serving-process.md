---
title: "Conduit bench's trace-gc pass reaches the process that serves requests"
status: in-progress
updated: 2026-12-07
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11247
claim: "2026-12-07T23:37:30Z"
assignee: "conduit-trace-gc-reaches-the-serving-process"
blocked-by: null
closed-reason: null
---

## Context

trails#11232 added `NODE_ARGS` to `examples/conduit/start.sh` and `scripts/bench/conduit/run.sh` so that `--trace-gc` goes on node's own command line (Node refuses it in `NODE_OPTIONS`). On the 2026-12-07 rig (c7i.4xlarge, 4,000 users, `0e8c999018`), the `--trace-gc` pass logged only the first 12 scavenges, from boot, while the pass's `gc-*.json` recorded 1,152. The traced process is the `trails` CLI (`packages/trailties/bin/trails.js`). The server that serves requests evidently runs in a process the flag does not reach. So `rebench-after-second-profile-fixes`'s growth per scavenge at 4,000 users is still unrecorded.

## Acceptance criteria

- Find which process serves requests under `trails server`, and pass `--trace-gc` to it. Alternatively, have `prof-hooks.mjs` record heap size after each scavenge.
- A rig pass at 4,000 users records heap growth per scavenge for main and the branch, and the result goes to `rebench-after-second-profile-fixes`.
