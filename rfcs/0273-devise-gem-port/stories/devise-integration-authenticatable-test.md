---
title: "devise: port test/integration/authenticatable_test.rb"
status: draft
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: devise-tests
packages: ["devise"]
deps:
  [
    devise-registrations-passwords-confirmations-unlocks-controllers,
    devise-views-and-helper,
    devise-failure-app,
  ]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/integration/authenticatable_test.rb` (712), driven through
`test/support/integration.rb` on rack-test. The worked end-to-end example of
RFC § Verification.

## Acceptance criteria

- Every test ported and passing; split leftovers into a new story if over
  the ceiling.
