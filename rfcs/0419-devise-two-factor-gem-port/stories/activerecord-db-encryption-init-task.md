---
title: "activerecord: add the db:encryption:init task"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-framework
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11831
claim: "2026-12-25T00:33:02Z"
assignee: "activerecord-db-encryption-init-task"
blocked-by: null
---

## Context

RFC § Design 6. Setting up devise-two-factor starts with
`rails db:encryption:init`, which prints a set of keys for the credentials file:
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/railties/databases.rake:521-533`.

`packages/activerecord/lib/trailties/databases.ts` ports that file's tasks but not
its `encryption` namespace. No existing story covers it.

## Acceptance criteria

- [ ] `db:encryption:init` prints the entry Rails prints, with three fresh
      32-character alphanumeric keys from `SecureRandom.alphanumeric`.
- [ ] The printed key names are the ones trails reads from credentials
      (`packages/trailties/lib/trailties/active-record.ts`, the
      `active_record_encryption.configuration` initializer). A test pastes the output
      into a credentials file and encrypts an attribute with it.
- [ ] The task is listed with Rails' description.
- [ ] It writes no file and opens no database connection.
