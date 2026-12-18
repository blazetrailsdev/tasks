---
title: "activestorage: map the parity gap to open stories and file the rest"
status: draft
updated: 2026-12-18
rfc: "0000-package-parity-true-up"
cluster: gap-triage
packages:
  - "activestorage"
deps: []
deps-rfc:
  - "0298-activestorage"
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On 2026-12-18 trailmap showed activestorage with api 730/730 and tests 582/587, so 0 API
members and 5 tests short of 100%. Its package RFC is `0298-activestorage`.

## Acceptance criteria

- [ ] On a clean `pnpm build` of trails `origin/main`, run
      `pnpm parity:api --package activestorage --missing --arity --inheritance` and
      `pnpm parity:test --package activestorage --missing`, and record the counts.
- [ ] Map every missing API member, missing test and non-permanent skip to an
      open story that will close it. List the mapping in the PR body.
- [ ] Anything not covered gets a new story in `0298-activestorage` (or the best-fit active
      RFC), via `pnpm tasks new`, with est-loc ≤ 500 and a precise list of
      members or tests.
- [ ] Misses that are parity-tool artefacts (the port exists, but the matcher
      misses it) get a story in `0332-parity` instead. Gaps that cannot be
      ported get a `PERMANENT-SKIP` with a runtime-facts reason, not a story.
- [ ] Every listed gap item is either accounted for or marked permanent.
