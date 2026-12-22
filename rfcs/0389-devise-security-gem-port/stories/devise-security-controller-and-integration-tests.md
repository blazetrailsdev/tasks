---
title: "devise-security: port the integration workflows"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-tests
packages: ["devise-security"]
deps:
  [
    "devise-security-test-dummy-app",
    "devise-security-controllers-views-and-locales",
    "devise-security-session-limitable-and-expirable",
  ]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:40Z"
assignee: "devise-security-controller-and-integration-tests"
blocked-by: null
closed-reason: null
---

## Context

`test/integration/test_paranoid_verification_code_workflow.rb` (2),
`test_password_expirable_workflow.rb` (2), `test_session_limitable_workflow.rb`
(3).

## Acceptance criteria

- [ ] All seven tests ported by name and passing.
