---
title: "devise-security: port SessionLimitable, Expirable and their hooks"
status: draft
updated: 2026-12-16
rfc: "0389-devise-security-gem-port"
cluster: security-models
packages: ["devise-security"]
deps: ["devise-security-config-add-module-and-compatibility"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`models/session_limitable.rb` (38), `hooks/session_limitable.rb` (44),
`models/expirable.rb` (127), `hooks/expirable.rb` (12). RFC § Design 3 on the
warden session.

## Acceptance criteria

- [ ] Hooks registered through the ported `Warden::Manager.after_set_user`.
- [ ] `test/test_session_limitable.rb` (6) ported and passing.
