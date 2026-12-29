---
title: "Records that fire at the same time do not share state"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-core
packages: ["aasm"]
deps: ["aasm-dsl-and-instance"]
deps-rfc: []
est-loc: 220
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-overlapping-records"
blocked-by: null
closed-reason: null
---

## Context

RFC § 5. Upstream keeps two things on the class while an event runs: the skip-validation
setting, which `run_without_validation!` changes and restores, and each transition's
`failures`. In Ruby only threads can see another record's values. In trails any `await` in a
guard or callback lets another record in.

Both move to ruby-compat's `Fiber.fork` (`packages/ruby-compat/lib/fiber.ts`), as in
`packages/state-machines`. Outside a firing, `failures` is still the transition's own array,
which the specs read.

## Acceptance criteria

- [ ] Trails-only: while one record is inside `runWithoutValidationBang()`, a second record's `runBang()` still sees validation as on.
- [ ] Trails-only: an event fired and awaited inside a callback of the first does see it as off, as in Ruby.
- [ ] Trails-only: two records refused at the same time each report only their own failed guards in `InvalidTransition`.
- [ ] Each test fails if its `Fiber.fork` is removed.
- [ ] The class's configuration is never written while an event runs.
