---
title: "devise: port Devise::FailureApp and failure_app_test"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controllers-helpers]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11303
claim: "2026-12-09T19:20:45Z"
assignee: "devise-failure-app"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/failure_app.rb` (287; an `ActionController::Metal` subclass
with `respond`, `http_auth`, `recall`, `redirect`, `i18n_message`,
`scope_url`). Test `test/failure_app_test.rb` (482).

## Acceptance criteria

- Ported; test passes (split remaining test cases into a follow-up story if
  over the ceiling).
