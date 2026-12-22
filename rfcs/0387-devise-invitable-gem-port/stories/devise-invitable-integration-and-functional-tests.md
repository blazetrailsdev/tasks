---
title: "devise_invitable: port the integration suites"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-tests
packages: ["devise-invitable"]
deps:
  [
    "devise-invitable-controllers",
    "devise-invitable-mailer-delivery-and-job",
    "devise-invitable-views-and-locales",
    "devise-invitable-test-rails-app",
  ]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11727
claim: "2026-12-22T21:08:59Z"
assignee: "devise-invitable-integration-and-functional-tests"
blocked-by: null
closed-reason: null
---

## Context

`test/integration/invitation_test.rb` (314 lines, 25 tests) and
`invitation_remove_test.rb` (2), driven through the Capybara DSL.

## Acceptance criteria

- [ ] All 27 tests ported by name and passing.
