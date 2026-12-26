---
title: "The extraction rejects a @noRailsEquivalent that states no claim"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11901
claim: "2026-12-26T19:58:33Z"
assignee: "dead-port-gate-skips-class-methods-and-public-functions"
blocked-by: null
closed-reason: null
---

## Context

trails#11864 made the extraction throw on a malformed receipt, naming its `file:line`.
One shape still passes it: a `@noRailsEquivalent` whose reason opens with neither
`PERMANENT` nor `CONVERGEABLE`. `noRailsEquivalentReason` in
`packages/parity/lib/api-compare/extract-ts-api.ts` skips the check when
`classifyReason(receipt) === "unclassified"`, because about 50 fixtures in
`packages/parity/test/api-compare/` carry such a reason and rewriting them did not fit
that PR's size limit.

So the same rule is held in three places:

- the extraction, for every other malformed receipt;
- `gateUnclassified` in `extra-surface.ts`, which prints the file and name but no line;
- `lintClaimless` in `lint-missing-rails-call-reasons.ts`, a regex over the text of each
  package's `lib/`, which names the line but can disagree with the extractor on what a
  tag is.

This is parity tooling, so it has no Rails counterpart.

## Acceptance criteria

- [ ] `noRailsEquivalentReason` throws on a reason that states neither claim, with the
      same `file:line` message as the other malformed shapes.
- [ ] The fixtures that carry a claimless reason use a bare `PERMANENT` or
      `CONVERGEABLE <story-id>`. No test name changes.
- [ ] `lintClaimless` and its call are deleted, and so are `gateUnclassified` and the
      `unclassified` counts of the extra-surface report where nothing else reads them.
- [ ] `docs/parity-gates.md` § "A receipt has two shapes" says the extraction rejects
      all of them.
- [ ] `pnpm parity:api:extra:gate` and `pnpm parity:api:reasons` pass.
