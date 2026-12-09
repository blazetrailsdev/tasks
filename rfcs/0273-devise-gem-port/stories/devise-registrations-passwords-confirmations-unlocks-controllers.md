---
title: "devise: port the Registrations, Passwords, Confirmations and Unlocks controllers"
status: done
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controller-base-and-sessions]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11304
claim: "2026-12-09T19:52:51Z"
assignee: "devise-module-eval-reads-and-trailing-requires"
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
