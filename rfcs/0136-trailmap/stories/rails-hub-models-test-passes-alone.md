---
title: "The Rails hub models test passes when run alone"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rails/test/models/hub_models_test.rb:74` calls `Repository.stub`, but the file never requires `minitest/mock`. Run alone it fails: `undefined method 'stub' for class Repository` (10 runs, 1 error). The full suite passes only because another test file loads it first, for example `rails/test/controllers/logs_controller_test.rb:2`.

Found while working on trailmap#296.

## Acceptance criteria

- [ ] `bin/rails test test/models/hub_models_test.rb` passes on its own.
- [ ] Every other file under `rails/test` that calls `.stub` or `Minitest::Mock` passes on its own too.
