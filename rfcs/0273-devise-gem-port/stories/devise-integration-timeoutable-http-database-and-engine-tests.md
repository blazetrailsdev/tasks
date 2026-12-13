---
title: "devise-integration-timeoutable-http-database-and-engine-tests"
status: in-progress
updated: 2026-12-13
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11394
claim: "2026-12-13T13:46:24Z"
assignee: "devise-integration-registerable-test"
blocked-by: null
closed-reason: null
---

## Context

Split from `devise-integration-remaining-tests`, whose PR ported
`trackable_test.rb` and stopped at the LOC ceiling. Left here, under
`vendor/devise/v5.0.4/test/integration/`: `timeoutable_test.rb` (18 tests),
`http_authenticatable_test.rb` (11), `database_authenticatable_test.rb` (10)
and `mounted_engine_test.rb` (4).

- The support is `packages/devise/test/support/integration.ts`. The pattern to
  follow is `packages/devise/test/integration/recoverable.test.ts`, and the
  webrat rows are in CONTRIBUTING.md, "Porting a webrat call".
- `timeoutable_test.rb:78-87` visits `edit_form_user_path`, which needs the
  fixture view `test/rails_app/app/views/users/edit_form.html.erb`
  (`button_to 'Update', update_form_user_path(current_user), method: 'put'`) at
  `packages/devise/test/trails-app/app/views/users/edit-form.html.tse`.
- `timeoutable_test.rb:34-35` stubs `Time.now` with `2.seconds.from_now`.
  `currentTimeInstant` (`packages/activesupport/lib/time-travel.ts`) calls
  `toZonedDateTime` on the stub, which a `TimeWithZone` does not answer, so
  stub with its `.utc()` as `trackable.test.ts` does.
- `mounted_engine_test.rb:28-34` sets `disable_clear_and_finalize` and draws a
  second time on the application's routes.

## Acceptance criteria

- The four files are ported with their Rails test names and pass, and
  `pnpm parity:test --package devise --assertions` shows no missing test and no
  assertion mismatch in any of them.
