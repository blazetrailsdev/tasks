---
title: "Recount the runs lost to an unrun comparison gate"
status: blocked
updated: 2026-12-14
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "parity"
deps: ["parity-gates-run-before-the-push"]
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Needs two weeks of CI runs after the pre-push hook merged (trails#11418, 2026-12-14). Countable from 2026-12-28."
closed-reason: null
---

## Context

`parity-gates-run-before-the-push` added the naming-shape gate and the receipt audit to
`pnpm parity:changed`, and a pre-push hook that stops a push whose changed packages it has
not measured. Its last criterion needs two weeks of runs after the hook lands, so it could
not be met in that PR.

## Acceptance criteria

- At least two weeks after the hook merged, the runs lost to a comparison gate are counted
  again by the method in `parity-gates-run-before-the-push`, and the number is set beside the
  one that story records.
- If the count has not fallen, say which gate still fails and whether `pnpm parity:changed`
  ran on the pushed tree.
