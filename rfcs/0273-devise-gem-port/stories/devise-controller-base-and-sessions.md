---
title: "devise: port DeviseController and Devise::SessionsController"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controllers-url-helpers-and-store-location, responders-respond-with]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11297
claim: "2026-12-09T16:48:13Z"
assignee: "devise-controller-base-and-sessions"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/app/controllers/devise_controller.rb` (226) and
`app/controllers/devise/sessions_controller.rb` (83). Tests
`test/controllers/internal_helpers_test.rb` (129),
`sessions_controller_test.rb` (102),
`inherited_controller_i18n_messages_test.rb` (53),
`custom_strategy_test.rb` (62).

## Acceptance criteria

- Both controllers ported (action names per CLAUDE.md "An action's name is
  its method's name"); four tests pass.
