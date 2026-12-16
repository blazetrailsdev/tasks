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

`Result` is `{ tree, failed }` for the whole run (`changed.ts`), and `pre-push.ts` `unmeasured` compares each package against that one tree. A rerun always re-measures every changed package.

## Acceptance criteria

- [ ] `Result` maps each package to the tree object it was measured at.
- [ ] `parity:changed` skips a package whose `lib`/`test`/`parity` objects match its recorded tree (`--force` to override).
- [ ] `pre-push.ts` reads the per-package map; tests cover a partial rerun.
