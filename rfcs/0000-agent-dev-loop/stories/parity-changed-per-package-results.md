---
title: "parity:changed records a measured tree per package"
status: ready
updated: 2026-12-16
rfc: "0000-agent-dev-loop"
cluster: parity-changed-speed
packages: [parity]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`parity:changed` writes one `Result` (`{ tree, failed }`, `packages/parity/lib/changed.ts`), and `pre-push.ts` `unmeasured` compares each package's `lib`/`test`/`parity` objects against that one tree. Fixing one package and rerunning re-measures every changed package.

## Acceptance criteria

- [ ] `Result` maps each package to the tree it was measured at, and to whether it failed.
- [ ] `parity:changed` skips a package whose `lib`/`test`/`parity` objects match its recorded tree; `--force` re-measures everything.
- [ ] `pre-push.ts` reads the per-package map, and a unit test covers a partial rerun.
