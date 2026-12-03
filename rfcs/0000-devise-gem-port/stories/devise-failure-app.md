---
title: "devise: port Devise::FailureApp and failure_app_test"
status: draft
updated: 2026-12-02
rfc: "0000-devise-gem-port"
cluster: devise-controllers
packages: ["devise"]
deps: [devise-controllers-helpers]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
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
