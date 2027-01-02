---
title: "Regenerate rails-error-classes.json from Rails 8.1.4.1"
status: done
updated: 2027-01-02
rfc: "0332-parity"
cluster: null
packages: []
deps:
  - bare-raise-scan-throws-on-raise-inside-class-level-block
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12214
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/eslint/rails-error-classes.json` still holds the bare-raise table built from Rails 8.0. `blazetrails/rails-error-parity`'s `inventedMessage` arm reads it, so a port that raises with the message Rails 8.1.4.1 gives is reported as inventing one.

trails#11533 hit this on `connection-adapters/abstract-adapter.ts`. Rails 8.1.4.1 raises `NotImplementedError` with a message in `self.dbconsole` and `reconnect` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract_adapter.rb:128-130`, `:1165-1167`), while the table listed both as bare. That PR deleted those two rows by hand.

Regenerating with `scripts/build-rails-error-manifest.ts` is blocked: the scan throws on `vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb:175` (story `bare-raise-scan-throws-on-raise-inside-class-level-block`). A local run with that throw turned into a warning showed the rest of the drift:

- added error classes: `CheckViolation`, `ExclusionViolation`, `DeprecatedAssociationError` and `MissingRequiredOrderError` (`active_record/errors.rb`)
- bare-raise rows removed: `dynamic-matchers.ts` (`prefix`, `finder`)
- added: `abstract-mysql-adapter.ts` `enableIndex` / `disableIndex`; `relation.ts` `createOrFindBy` / `createOrFindByBang` (`Rollback`); actionpack `action-controller/metal/head.ts` `head` (`DoubleRenderError`)
- changed: the database-config rows swap `pool` for `minConnections` / `maxConnections`

## Acceptance criteria

- [ ] `pnpm tsx scripts/build-rails-error-manifest.ts` regenerates `rails-error-classes.json` from `vendor/rails/v8.1.4.1` with no hand edits.
- [ ] Every new `rails-error-parity` report the regenerated table raises is fixed in code (a missing error class ported, an invented message removed), not baselined.
- [ ] `pnpm parity:lint:counts:ci` passes with no row raised.
