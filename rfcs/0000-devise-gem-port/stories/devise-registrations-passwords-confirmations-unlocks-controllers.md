---
title: "devise: port the Registrations, Passwords, Confirmations and Unlocks controllers"
status: draft
updated: 2026-12-02
rfc: "0000-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controller-base-and-sessions]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/app/controllers/devise/{registrations (169), passwords (88),
confirmations (54), unlocks (52)}_controller.rb`. Tests
`test/controllers/passwords_controller_test.rb` (39),
`custom_registrations_controller_test.rb` (42).

## Acceptance criteria

- Four controllers ported; two tests pass.
