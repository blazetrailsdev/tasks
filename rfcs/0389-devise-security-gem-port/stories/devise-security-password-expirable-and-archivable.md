---
title: "devise-security: port PasswordExpirable, PasswordArchivable and OldPassword"
status: draft
updated: 2026-12-16
rfc: "0389-devise-security-gem-port"
cluster: security-models
packages: ["devise-security"]
deps: ["devise-security-config-add-module-and-compatibility"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`models/password_expirable.rb` (122), `models/password_archivable.rb` (87),
`models/active_record/old_password.rb` (5),
`hooks/password_expirable.rb` (7). The `old_passwords` table is in
`test/dummy/db/migrate/20120508165529_create_tables.rb:35-42`.

## Acceptance criteria

- [ ] All ported; `OldPassword` is an `ActiveRecord::Base` model over
      `old_passwords` exactly as upstream.
- [ ] `test/test_password_expirable.rb` (7) and
      `test/test_password_archivable.rb` (6) ported and passing.
