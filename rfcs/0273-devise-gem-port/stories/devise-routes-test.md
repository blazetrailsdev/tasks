---
title: "devise: port routes_test.rb and the fixture app's routes"
status: draft
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: devise-tests
packages: ["devise"]
deps: [devise-routes, devise-test-rails-app]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/routes_test.rb` (276) against `test/rails_app/config/routes.rb`
(130).

## Acceptance criteria

- Fixture routes mirrored; every routes test ported and passing.
