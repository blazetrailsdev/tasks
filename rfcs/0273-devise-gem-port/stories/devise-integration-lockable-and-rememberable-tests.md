---
title: "devise-integration-lockable-and-rememberable-tests"
status: in-progress
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11377
claim: "2026-12-12T13:36:46Z"
assignee: "devise-integration-lockable-and-rememberable-tests"
blocked-by: null
closed-reason: null
---

## Context

Split from `devise-integration-remaining-tests`, whose PR ported
`trackable_test.rb` and stopped at the LOC ceiling. Left here:
`vendor/devise/v5.0.4/test/integration/lockable_test.rb` (17 tests) and
`rememberable_test.rb` (18 tests).

- The support is `packages/devise/test/support/integration.ts`. The pattern to
  follow is `packages/devise/test/integration/recoverable.test.ts`, and the
  webrat rows are in CONTRIBUTING.md, "Porting a webrat call".
- `lockable_test.rb:73-87` ("unlocked pages should not be available if email
  strategy is disabled") holds an `assert_raise Webrat::NotFoundError`. That is
  a `queryAll*` query with `toBeEmpty()` plus a `webrat(line)` row in
  `packages/devise/parity/assertion-receipts.ts`.
- `lockable_test.rb:36` stubs `User.any_instance.devise_mailer` with
  `Users::Mailer`, which is ported
  (`packages/devise/test/trails-app/app/mailers/users/mailer.ts`).
- `rememberable_test.rb:6-20` builds a signed cookie through
  `ActionController::TestRequest`. `swap ApplicationController,
allow_forgery_protection: true` is already used in `authenticatable.test.ts`.

## Acceptance criteria

- Both files are ported with their Rails test names and pass, and
  `pnpm parity:test --package devise --assertions` shows no missing test and no
  assertion mismatch in either.
