---
title: "devise-security: port the integration workflows"
status: draft
updated: 2026-12-16
rfc: "0000-devise-security-gem-port"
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
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/integration/test_paranoid_verification_code_workflow.rb` (2),
`test_password_expirable_workflow.rb` (2), `test_session_limitable_workflow.rb`
(3).

## Acceptance criteria

- [ ] All seven tests ported by name and passing.
