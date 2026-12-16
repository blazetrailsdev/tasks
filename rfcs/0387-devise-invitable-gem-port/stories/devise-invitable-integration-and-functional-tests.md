---
title: "devise_invitable: port the integration suites"
status: draft
updated: 2026-12-16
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
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/integration/invitation_test.rb` (314 lines, 25 tests) and
`invitation_remove_test.rb` (2), driven through the Capybara DSL.

## Acceptance criteria

- [ ] All 27 tests ported by name and passing.
