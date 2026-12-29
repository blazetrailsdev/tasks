---
title: "The pre-push hook runs the units parity:changed has not passed, instead of refusing"
status: closed
updated: 2026-12-28
rfc: "0403-agent-dev-loop-round-2"
cluster: gate-feedback
packages: [parity]
deps:
  [
    parity-commands-build-a-stale-dist-first,
    parity-changed-ends-with-the-failing-gate,
    recount-runs-lost-to-unrun-comparison-gates,
  ]
deps-rfc: []
est-loc: 130
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Obsolete: operator ruling 2026-12-28, shipped in trails#11997. A push no longer needs a parity:changed pass, so the hook has no missing units to run; CI runs the comparison gates."
---

## Context

`packages/parity/lib/pre-push.ts` stops a push when a changed package has no recorded pass (`unmeasured`). In the sample, 164 of 538 push calls were refused, in 56 of 72 sessions. 74 results name the missing pass. The other 90 mostly hide the reason, because git and husky print two lines after it and 63 were cut by `tail`; for 58 of them the following calls showed the same cause.

Of the 74, 42 came within 12 commands of a `parity:changed` run, often because a small commit or a rebase came between. The median time from a refusal to a good push was 99s, and the total 7.8h.

`parity:changed` took a median of 50s for one unit (p90 110s) and 75s for two (p90 263s). For three or more, medians ran from 194s to 293s and a p90 reached 488s, which is close to the 10-minute limit on an agent's tool call. It also writes its results once, at the end of `main` (`changed.ts`), so a killed run loses every pass.

RFC 0332's `recount-runs-lost-to-unrun-comparison-gates` counts the current hook's effect on CI from 2026-12-28. It is in `deps`, because this change would blur that count.

## Acceptance criteria

- [ ] `parity:changed` records each unit's pass as the unit ends, so a killed run keeps the finished ones and the next run skips them. A test covers it.
- [ ] When the pushed commit is `HEAD`, the tree is clean, at most two units are missing and no shared package changed, the hook runs the missing units itself, records the passes, and lets the push continue.
- [ ] With three or more missing units, or a changed `ruby-compat` or `activesupport` (which needs `--full`), the hook refuses as it does now. It prints the exact command, `--full` included, as its last line.
- [ ] If a unit fails, the push stops with the failing gate's summary. Whether an already recorded failure still lets a push through does not change.
- [ ] When the tree has uncommitted changes to compared files, the hook refuses as it does now, and says why.
- [ ] The hook says at the start which units it will run.
- [ ] A push with nothing left to measure is no slower than now.
