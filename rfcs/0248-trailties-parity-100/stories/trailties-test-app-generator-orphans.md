---
title: "trailties: port the 5 remaining app_generator_test.rb misses"
status: in-progress
updated: 2026-12-04
rfc: "0248-trailties-parity-100"
cluster: test-ports
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11119
claim: "2026-12-04T21:56:47Z"
assignee: "mount-warden-manager-in-trails-middleware"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.0.5.2/railties/test/generators/app_generator_test.rb` is Miss for these tests on trails main `5bb6d51256`, and all three
`trailties-test-app-generator-part-*` stories are done. Port them into
`packages/trailties/test/generators/app-generator.test.ts`:

- `:130` application new exits with non zero code on invalid application name
- `:135` application new exits with message and non zero code when generating inside existing rails directory
- `:145` application new show help message inside existing rails directory
- `:553` does not generate system test files if skip system test is given
- `:1313` devcontainer supports pretend

`test_web_console` and `test_skip_dev_gems` are receipted by `trailties-receipt-ruled-gaps`.

## Acceptance criteria

- [ ] The five tests are matched, so the only app_generator rows left are `PERMANENT-SKIP:` receipts.
- [ ] Lib fixes land in the same PR.
