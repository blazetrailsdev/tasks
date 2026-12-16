---
title: "devise_invitable: port separate_invitations_test.rb and models_test.rb"
status: draft
updated: 2026-12-16
rfc: "0000-devise-invitable-gem-port"
cluster: invitable-tests
packages: ["devise-invitable"]
deps: ["devise-invitable-models", "devise-invitable-test-rails-app"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/models/separate_invitations_test.rb` (405 lines, 20 tests; the 3.x
`devise_invitations` table) and `test/models_test.rb` (129 lines, 17 tests;
module inclusion and config options).

## Acceptance criteria

- [ ] All 37 tests ported by name and passing on SQLite, PG and MariaDB.
