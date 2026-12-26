---
title: "Port the array and Active Record enumerators"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-jobs
packages: [sidekiq]
deps: [sidekiq-active-job-and-rails]
deps-rfc: []
est-loc: 300
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:46Z"
assignee: "sidekiq-iterable-enumerators"
blocked-by: null
closed-reason: null
---

## Context

`job/iterable/enumerators.rb` (135 lines) and `active_record_enumerator.rb` (53). `csv_enumerator.rb` is out of scope: trails has no CSV library. `job/iterable.rb` requires `enumerators.rb`, so this comes first.

## Acceptance criteria

- [ ] Both files are ported.
- [ ] `csv_enumerator` and `csv_batches_enumerator` raise the `ArgumentError` Ruby raises when CSV is not loaded.
- [ ] The 11 tests of `active_record_enumerator_test.rb` are ported under their Ruby names and pass.
- [ ] The 10 tests of `csv_enumerator_test.rb` are `PERMANENT-SKIP`.
