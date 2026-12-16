---
title: "devise_invitable: port the model test suites"
status: draft
updated: 2026-12-16
rfc: "0000-devise-invitable-gem-port"
cluster: invitable-tests
packages: []
deps: ["devise-invitable-models", "devise-invitable-test-rails-app"]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/models/invitable_test.rb` (937 lines, 88 tests),
`test/models/separate_invitations_test.rb` (20), `test/models_test.rb` (17).

## Acceptance criteria

- [ ] All 125 tests ported by name and passing on SQLite, PG and MariaDB.
- [ ] Any test left `it.skip` carries a `PERMANENT-SKIP:` line citing a
      ratified CLAUDE.md section, or a story id.
