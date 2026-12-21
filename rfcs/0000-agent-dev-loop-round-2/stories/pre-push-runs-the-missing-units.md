---
title: "The pre-push hook runs the units parity:changed has not passed, instead of refusing"
status: draft
updated: 2026-12-21
rfc: "0000-agent-dev-loop-round-2"
cluster: gate-feedback
packages: [parity]
deps: [parity-changed-builds-before-it-measures, parity-changed-ends-with-the-failing-gate]
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`packages/parity/lib/pre-push.ts` stops a push when a changed package has no recorded pass (`unmeasured`). In the sample, 164 of 538 push calls were refused, in 56 of 72 sessions. 74 results name the missing pass. The other 90 mostly hide the reason, because git and husky print two lines after it and 63 were cut by `tail`; for 58 of them the following calls showed the same cause.

Of the 74, 42 came within 12 commands of a `parity:changed` run, often because a small commit or a rebase came between. The median time from a refusal to a good push was 99s, and the total 7.8h.

RFC 0332's `recount-runs-lost-to-unrun-comparison-gates` measures the hook's effect on CI from 2026-12-28. Coordinate the dates, so that this change does not blur that count.

## Acceptance criteria

- [ ] When the pushed commit is `HEAD` and the tree is clean, the hook runs the missing units itself, records the passes, and lets the push continue.
- [ ] If a unit fails, the push stops with the failing gate's summary. Whether an already recorded failure still lets a push through does not change.
- [ ] When the tree has uncommitted changes to compared files, the hook refuses as it does now, and says why.
- [ ] The hook says at the start which units it will run.
- [ ] A push with nothing left to measure is no slower than now.
