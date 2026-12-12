---
title: "devise-controllers-helpers-and-url-helpers-tests"
status: done
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-test-helpers
deps-rfc: []
est-loc: null
priority: null
pr: trails#11368
claim: "2026-12-12T00:30:04Z"
assignee: "devise-controllers-helpers-and-url-helpers-tests"
blocked-by: null
closed-reason: null
---

## Context

trails#11292 ported `Devise::Controllers::Helpers`
(`packages/devise/lib/controllers/helpers.ts`,
`vendor/devise/v5.0.4/lib/devise/controllers/helpers.rb`) and
`Devise::Controllers::UrlHelpers`
(`packages/devise/lib/controllers/url-helpers.ts`,
`vendor/devise/v5.0.4/lib/devise/controllers/url_helpers.rb`) and closed
`devise-controllers-helpers` and
`devise-controllers-url-helpers-and-store-location`, whose acceptance criteria
named these two tests. Neither test could be ported there: both are
`Devise::ControllerTestCase` tests (`vendor/devise/v5.0.4/test/test_helper.rb`,
`test/support/helpers.rb`), which sit on `Devise::Test::ControllerHelpers`,
owned by `devise-test-helpers`.

- `vendor/devise/v5.0.4/test/controllers/helpers_test.rb` (338 lines, 50
  tests) → `packages/devise/test/controllers/helpers.test.ts`.
- `vendor/devise/v5.0.4/test/controllers/url_helpers_test.rb` (67 lines, 5
  tests) → `packages/devise/test/controllers/url-helpers.test.ts`.

The modules are covered in the meantime by
`packages/devise/test/controllers/helpers.trails.test.ts` and
`url-helpers.trails.test.ts`, which stub the controller and warden.

## Acceptance criteria

- Both test files ported with Rails test names verbatim, on
  `Devise::ControllerTestCase` and the fixture app's routes
  (`packages/devise/test/trails-app/config/routes.ts`); `pnpm parity:test`
  matches all 55 tests.
- Assertions in the two `*.trails.test.ts` files that the ported tests now
  cover are deleted.
