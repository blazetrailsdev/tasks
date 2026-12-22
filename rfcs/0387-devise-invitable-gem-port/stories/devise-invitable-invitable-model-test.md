---
title: "devise_invitable: port test/models/invitable_test.rb"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-tests
packages: ["devise-invitable"]
deps: ["devise-invitable-models", "devise-invitable-test-rails-app"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11727
claim: "2026-12-22T21:09:05Z"
assignee: "devise-invitable-invitable-model-test"
blocked-by: null
closed-reason: null
---

## Context

`test/models/invitable_test.rb` (937 lines, 88 tests), the core suite for
`Devise::Models::Invitable`.

## Acceptance criteria

- [ ] All 88 tests ported by name and passing on SQLite, PG and MariaDB.
- [ ] Any test left `it.skip` carries a `PERMANENT-SKIP:` line citing a
      ratified CLAUDE.md section, or a story id.
