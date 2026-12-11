---
title: "devise: port Devise::Test::ControllerHelpers and IntegrationHelpers"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: devise-tests
packages: ["devise"]
deps: [devise-controllers-helpers, port-warden-test-helpers]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11361
claim: "2026-12-11T17:00:19Z"
assignee: "devise-generators"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/test/controller_helpers.rb` (156; stubs a
`Warden::Proxy` on the test request, `catch(:warden)` via ruby-compat's
`kernelCatch`), `integration_helpers.rb` (63; `Warden::Test::Helpers`).
Tests `test/test/controller_helpers_test.rb` (208),
`integration_helpers_test.rb` (34).

## Acceptance criteria

- Both helpers ported, usable from a vitest test; both tests pass.
