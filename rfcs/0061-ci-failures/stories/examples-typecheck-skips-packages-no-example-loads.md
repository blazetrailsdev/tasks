---
title: "A declaration change no example loads skips the examples typecheck"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

Since trails#12093 any changed declaration of a published package runs `Examples type check` on a PR (44 to 93 s). On the last 12 commits on `main` before it, 10 changed a declaration. Two of those 10 (trails#12080 and trails#12087) changed only `app-parity`, whose types no program under `pnpm examples:typecheck` loads: `examples/electron-writebook/parity.config.ts` imports it, but is outside that app's tsconfig `include`.

- `packages/parity/lib/unknown-count.ts` `changedTypes` compares every package `shippedPackages` returns.
- The guides checker (`scripts/guides-typecheck/package.json`) depends on nearly every package, `app-parity` included, so a dependency list alone does not separate them: what counts is what the examples, guides and playground import.

## Acceptance criteria

- A PR that changes only the declarations of packages that no example, guide or playground program loads skips the step.
- The set is derived from what those programs load, not from a hand-kept list, or a test fails when the list goes stale.
- A PR that changes a loaded package's declarations still runs the step.
- The PR body states how many of the last 12 package commits would run the step before and after.
