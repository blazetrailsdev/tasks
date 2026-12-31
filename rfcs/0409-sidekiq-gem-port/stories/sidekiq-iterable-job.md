---
title: "Port iterable jobs"
status: blocked
updated: 2026-12-31
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-jobs
packages: [sidekiq]
deps:
  - sidekiq-iterable-enumerators
  - sidekiq-testing
  - parity-inlined-from-pairs-a-module-that-only-a-module-includes
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: "2026-12-31T14:59:24Z"
assignee: "sidekiq-iterable-job"
blocked-by: "Ported by sidekiq#1; all 28 iterable_test.rb names are present, 26 pass and 2 are permanent CSV skips (RFC 0409 non-goal). One criterion is left: parity api lists Job::Iterable#initialize as missing. Needs sidekiq-bumps-to-the-trails-release-with-trails-12108, which holds the tested change, and through it extra-surface-allows-the-constructor-paired-with-a-module-includer."
closed-reason: null
---

## Context

`iterable_job.rb` (56 lines), `job/iterable.rb` (322) and `job/interrupt_handler.rb` (24). `build_enumerator` answers a Ruby Enumerator; here it is an async iterable of `[item, cursor]`.

sidekiq#1 ported the files and the 28 tests: 26 pass, and 2 are permanent CSV skips (an RFC 0409 non-goal). What is left is the third criterion: `parity api` lists `initialize → constructor` as missing from `job/iterable.rb` (1,050 of 1,051 methods). sidekiq#22 pins trails `0.1.0-alpha0.22`, whose parity can credit it. In `lib/sidekiq/iterable-job.ts`:

- Assign `Base` as a named class expression, `(IterableJob as { Base: unknown }).Base = class Base { … }`. An unexported `class Base` is not extracted.
- Turn its seven fields into `declare` fields and assign them in the constructor ahead of the `perform` guard, in the Ruby order.
- Replace the constructor's `@noRailsEquivalent` with `@inlinedFrom Sidekiq::Job::Iterable#initialize sidekiq/v8.1.8/lib/sidekiq/job/iterable.rb:26-36`.
- Remove the `@noRailsEquivalent PERMANENT` on the `Base` class. Kept, it fails `parity comparison` as a redundant tag.

The review of sidekiq#22 tried this on that release: 1,051 of 1,051 methods, and `parity comparison` passes.

## Acceptance criteria

- [ ] The files are ported, and a job resumes from its cursor after a shutdown.
- [ ] The 28 tests of `iterable_test.rb` are ported under their Ruby names; 26 pass and 2 are permanent CSV skips.
- [ ] `parity:api` lists no missing member in these files.
