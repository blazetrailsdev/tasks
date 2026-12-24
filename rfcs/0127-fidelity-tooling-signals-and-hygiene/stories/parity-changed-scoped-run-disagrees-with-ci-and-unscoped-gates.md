---
title: "Local scoped parity:changed reports stale pins, call rows and extras that CI and the unscoped gates do not"
status: closed
updated: 2026-12-24
rfc: "0127-fidelity-tooling-signals-and-hygiene"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Premise gone, checked on trails main (2198674e0d): a scoped run of activerecord passes every gate on `main` at 2198674e0d, where this story reports it red"
---

## Context

On trails#10987 (head `7f929e7a91`, worktree built with `pnpm build`, compare
forced with `API_COMPARE_FORCE=1 pnpm parity:api`), `pnpm parity:changed`
scoped to activerecord exited 1 twice in a row with:

- body-pins: 3 STALE pins — `base.rb:initialize_dup`,
  `encryption.rb:eager_load!`, `relation/query_attribute.rb:hash`;
- call-args: 4 NEW rows — `associations/preloader/through-association.ts
preload_index with_index()`, `relation/calculations.ts
execute_grouped_calculation with_index()`, and two
  `connection-adapters/postgresql-adapter.ts add_pg_decoders new(kwargs…)`;
- extra-surface: activerecord novel 0 → 6, total 0 → 7.

The PR touched no `packages/activerecord/lib` file. On the same tree the
unscoped gates (`pnpm parity:api:pins`, `parity:api:calls:args`,
`parity:api:extra:gate`) all passed, and CI's "Rails API/Test Comparison
(scoped)" job passed on the same commit. So the local scoped run
(`scripts/parity/changed.ts`: `extract-ts-api.ts --package activerecord`, then
`compare.ts --package activerecord`) reaches a different answer from both the
unscoped local run and CI's scoped run.

Not diagnosed. Candidates: the scoped extractor reading a stale local or
shared extraction cache for the other packages; a pair that only matches
through another package's extraction (`initialize_dup` is credited through
activemodel); or CI building something the local `pnpm build` does not.

## Acceptance criteria

- [ ] The cause is identified: reproduce on a clean worktree of `main` with
      `pnpm build && pnpm parity:changed` after touching one activerecord
      test file, and name which input differs from CI's scoped job.
- [ ] `pnpm parity:changed` scoped to a package gives the same verdict as
      CI's scoped job on the same tree, or fails loudly naming the stale
      input instead of reporting pins, call rows and extras that are not
      real.
- [ ] A test in `scripts/parity/` covers the fixed case.
