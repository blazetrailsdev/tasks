---
title: "gate: a CONVERGEABLE receipt's story id is never checked against the tasks DB"
status: in-progress
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11805
claim: "2026-12-24T16:04:31Z"
assignee: "arm-throw-gate-reports-ok-on-stale-call-skeletons"
blocked-by: null
closed-reason: null
---

## Context

After PR #7163 there are ~114 `@noRailsEquivalent` / `@missingRailsCall` /
`@missingRailsArgs` receipts whose `CONVERGEABLE` claim names a story id, and
`parity:api:reasons` (`scripts/api-compare/lint-missing-rails-call-reasons.ts`,
`lintBareConvergeable`) now enforces that a story id is PRESENT. Nothing checks
that the id RESOLVES: a typo, a renamed slug, or a story that has since been
closed all read as a valid receipt.

`scripts/stale-story-references.ts` is the nearest existing check, but it only
matches a slug sitting in the same comment sentence as a forward-looking phrase
("converged by", "once X lands", …). A receipt carries no prose by
construction — `PERMANENT` and `CONVERGEABLE <story-id>` are the only two
shapes `no-freeform-comments` permits — so every one of them is invisible to it.

## Converged shape

Extend `parity:api:reasons` (or `stale-story-references.ts`, whichever owns the
tasks-DB read) to resolve each `CONVERGEABLE <story-id>` against the tasks
checkout, failing on an id that names no story. A closed or done story is the
same signal `stale-story-references.ts` already treats as stale: the receipt
outlived its convergence and should have come off with it.

## Acceptance criteria

- A receipt naming a non-existent story id fails the check, with the file:line
  and the id.
- A receipt naming a `done`/`closed` story is reported the way
  `stale-story-references.ts` reports a landed story with a pending citation.
- The check fails where no tasks checkout is reachable, as the rest of
  `scripts/stale-story-references.test.ts` does ("refuses to pass without a tasks
  checkout"). Amended in trails#11805: this asked for a no-op, which would let CI
  pass with nothing checked.
- Unit tests cover: resolving id, missing id, closed id, no-tasks-checkout.

## Partly shipped, 2026-12-24

`scripts/stale-story-references.ts` now reads `CONVERGEABLE` receipts (`RECEIPT_PHRASE`) and reports one
whose story is done or closed. What is left is the first criterion: `staleStoryReferences` returns only
done and closed stories, so an id that names no story still passes.
