---
title: "devise-security: port ParanoidVerification and SecurityQuestionable"
status: draft
updated: 2026-12-16
rfc: "0000-devise-security-gem-port"
cluster: security-models
packages: ["devise-security"]
deps: ["devise-security-config-add-module-and-compatibility"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`models/paranoid_verification.rb` (40), `hooks/paranoid_verification.rb` (5),
`models/security_questionable.rb` (19).

## Acceptance criteria

- [ ] All ported; `Devise.verification_code_generator` is called as a proc.
- [ ] `test/test_paranoid_verification.rb` (14) ported and passing.
