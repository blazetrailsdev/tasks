---
title: "trailties: CI ratchet so parity cannot regress before the 100% gate"
status: in-progress
updated: 2026-12-19
rfc: "0248-trailties-parity-100"
cluster: receipts
packages: ["trailties", "scripts"]
deps: ["trailties-test-wrong-describe-and-skip-receipts-2"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11599
claim: "2026-12-19T21:40:59Z"
assignee: "trailties-parity-ratchet-gate"
blocked-by: null
closed-reason: null
---

## Context

`trailties-parity-100-gate` enforces 100% and can land only once every other story is done. Until then, nothing stops
regressions: wrong describes went from 0 to 17 and unreceipted skips from 0 to 41 after their story closed. Following
the shape of `activesupport-parity-100-gate` (RFC 0246), add a ratchet CI check now, run on PRs that touch
`packages/trailties`. It fails when:

- trailties test Desc or Move is above 0, after `trailties-test-wrong-describe-and-skip-receipts-2` lands, or
- a new `it.skip` / `describe.skip` appears without a `PERMANENT-SKIP:` or `BLOCKED: <open-story-id>` line, or
- test Miss or API Miss rises above a checked-in baseline (the baseline only goes down, and a PR that lowers the
  count updates it).

## Acceptance criteria

- [ ] The CI check exists, passes on main, and fails on a PR that adds an unreceipted skip or raises Miss.
- [ ] The baseline file and how to lower it are documented in `packages/trailties/CLAUDE.md`.
