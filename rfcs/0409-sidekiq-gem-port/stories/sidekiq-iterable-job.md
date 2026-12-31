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

## Acceptance criteria

- [ ] The files are ported, and a job resumes from its cursor after a shutdown.
- [ ] The 28 tests of `iterable_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
