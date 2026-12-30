---
title: "solid-queue: pending-migration messages name the trails commands"
status: draft
updated: 2026-12-30
rfc: "0351-solid-queue"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two solid-queue messages tell the user to run a `rails` command, which a trails
app does not have:

- `packages/solid-queue/lib/batch.ts:31` (`PendingMigrations`):
  `bin/rails solid-queue:update` and `bin/rails db:migrate`. Ruby:
  `vendor/solid_queue/v1.7.2/app/models/solid_queue/batch.rb:8`.
- `packages/solid-queue/lib/record.ts:40-42` (`warnAboutPendingMigrations`):
  `rails solid-queue:update` and `rails db:migrate`. Ruby:
  `vendor/solid_queue/v1.7.2/app/models/solid_queue/record.rb:27-35`.

The settled rename is `rails` to `trails` (docs/ruby-ts-conventions.md, the
token table), and `activerecord` follows it: `bin/trails db:migrate`
(`packages/activerecord/lib/migration.ts:201`).

## Acceptance criteria

- [ ] Both messages name the `trails` command (`bin/trails` where Ruby has
      `bin/rails`), and are otherwise Ruby's text.
- [ ] Any test that checks either message expects the new text.
