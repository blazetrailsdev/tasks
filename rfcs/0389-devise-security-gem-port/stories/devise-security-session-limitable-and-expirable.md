---
title: "devise-security: port SessionLimitable, Expirable and their hooks"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-models
packages: ["devise-security"]
deps: ["devise-security-config-add-module-and-compatibility"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:15Z"
assignee: "devise-security-session-limitable-and-expirable"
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
