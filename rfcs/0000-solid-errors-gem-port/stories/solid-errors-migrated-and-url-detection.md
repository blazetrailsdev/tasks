---
title: "Port SolidErrors.migrated? and the dashboard URL detection"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-dashboard
packages: ["solid-errors"]
deps: ["solid-errors-routes-and-errors-controller"]
deps-rfc: []
est-loc: 260
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §3. `vendor/solid_errors/v0.9.1/lib/solid_errors.rb:61-68` and `:83-106`.

- `:61-68` — `migrated?`: for `Error` and `Occurrence`, the table exists and
  every column this version uses is present (`exception_class message
severity source resolved_at fingerprint created_at updated_at`, and
  `error_id backtrace context created_at updated_at`).
- `:83-89` — `url_helper_name` / `url_options`, memoised over the private
  detectors.
- `:93-106` — private `find_solid_errors_route` (the first application route
  whose name ends with `"solid_errors"`), `detect_url_helper_name` (that
  route's name, else `:solid_errors`), `detect_url_options` (the route's
  `subdomain` constraint when it is a String, else `{}`).

Test: `vendor/solid_errors/v0.9.1/test/solid_errors/migrated_test.rb` (3):
"migrated when the errors database has the current schema", "not migrated
when a column this version uses is missing", "not migrated when a table is
missing".

The URL detection is covered through the mailer
(`error_mailer_test.rb:36-48`, `:100-111`), in
`solid-errors-error-mailer-test`.

## Acceptance criteria

- [ ] `isMigrated()` is async where `table_exists?` and `column_names` are in
      trails, and names the two models at call time, so `lib/solid-errors.ts`
      takes no module-evaluation dependency on the `app/` files (RFC §4).
- [ ] `(columns - model.column_names).empty?` is an array difference on the
      column names as the database has them (snake_case).
- [ ] `urlHelperName` and `urlOptions` memoise with `||=` semantics: a
      configured value wins, and a `nil` written by the app re-triggers
      detection, which `error_mailer_test.rb:110` relies on
      (`SolidErrors.url_options = nil` in its `ensure`).
- [ ] `find_solid_errors_route` reads
      `Trails.application.routes.routes`, compares `r.name&.to_s`, and
      memoises in a module-private slot. A mounted engine's route is named by
      `railtieName()` (`packages/actionpack/lib/action-dispatch/routing/mapper.ts:1597-1599`),
      which is `solid_errors` for this engine, so the comparison is the
      gem's. A test mounts the engine with `as: "admin_solid_errors"` and
      asserts the detected helper name follows.
- [ ] `detect_url_options` reads the route's `constraints` with `dig` and
      answers `{ subdomain }` only for a String.
- [ ] The three private methods are `@internal` members, not exported
      functions of another name.
- [ ] `test/solid-errors/migrated.test.ts` ports the 3 tests under their
      names. Two of them drop a column or a table; each restores the schema
      in teardown (the Ruby relies on the test transaction rolling DDL back,
      which SQLite and PostgreSQL do and MariaDB does not), and the PR says
      how the MariaDB lane is kept clean.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/solid-errors/migrated.test.ts
pnpm parity:changed
```
