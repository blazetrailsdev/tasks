---
title: "devise-security: port ParanoidVerification and SecurityQuestionable"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-models
packages: ["devise-security"]
deps: ["devise-security-config-add-module-and-compatibility"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:19Z"
assignee: "devise-security-paranoid-verification-and-security-questionable"
blocked-by: null
closed-reason: null
---

## Context

`models/paranoid_verification.rb` (40), `hooks/paranoid_verification.rb` (5),
`models/security_questionable.rb` (19).

## Acceptance criteria

- [ ] All ported; `Devise.verification_code_generator` is called as a proc.
- [ ] `test/test_paranoid_verification.rb` (14) ported and passing.
