---
title: "Check addColumn and changeColumnDefault"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-checks
packages: ["strong-migrations"]
deps: ["strong-migrations-mysql-and-mariadb-adapters"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:31Z"
assignee: "strong-migrations-checks-add-column-and-default"
blocked-by: null
---

## Context

Upstream: `check_add_column` (`checks.rb:30-94`), `check_change_column_default`
(`:333-343`), `test/add_column_test.rb` and `test/change_column_default_test.rb`. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`partialInserts` is at `packages/activerecord/lib/base.ts:673`. A Ruby `Proc` default is a
function here.

## Acceptance criteria

- [ ] Both checks are ported.
- [ ] All 18 `add_column` cases and all 5 `change_column_default` cases are ported; the 4 algorithm and lock cases skip below Active Record 8.2.
- [ ] The `addColumnDefault`, `addColumnDefaultCallable` and `addColumnJson` samples pass the type-check-and-run test, backfill included.
- [ ] `changeColumnDefault` prints `this.config.activeRecord.partialInserts = false;`, and a test puts that line in an app's configuration and sees the check stop firing.
