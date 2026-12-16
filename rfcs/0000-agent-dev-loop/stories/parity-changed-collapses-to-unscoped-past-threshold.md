---
title: "parity:changed runs one unscoped compare past a package threshold"
status: ready
updated: 2026-12-16
rfc: "0000-agent-dev-loop"
cluster: parity-changed-speed
packages: [parity]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`steps()` (`packages/parity/lib/changed.ts:103-117`) runs `scripts/ci/scoped-comparison.sh <pkg>` serially once per changed package, at 20-30s+ each, so a 45-package sweep takes about 20 minutes before pre-push accepts the push. CI runs the comparison unscoped once. See RFC Part 2.

## Acceptance criteria

- [ ] When more than N packages (default 5; env override) would run, `parity:changed` runs the unscoped stack once instead of N scoped runs.
- [ ] The written `Result` covers every changed package, so `pre-push.ts` `unmeasured` reports none.
- [ ] Unit test of `plan`/`steps` for both sides of the threshold.
