---
title: "The generated authentication tests pass in a generated app"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11533
claim: "2026-12-17T11:51:09Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: null
---

## Context

Found while checking `trails-test-generated-app-loads-bcrypt`. With trails#11513 on main, `bin/trails test` in a packed, generated app loads `User` with no `LoadError`. The app was made with `trails new`, `trails generate authentication`, `vite:install`, a root route and `db:migrate`. Nine of its eleven generated sessions and passwords tests still fail, for three reasons:

- `t.get(t.newSessionPath())` and every other test that renders a view fail with `__lookup(...) is not a function`. The message comes from `__lookup` in the compiled view (`.trails/views/**/*.html.tse.js`): the scope answered a name with a value that is not a function. Which name it is has not been found. `WidgetsController#index` renders through the same layout in a system test, so the integration-test path differs.
- `SessionTestHelper.signInAs` (`packages/trailties/lib/generators/test-unit/authentication/templates/test/test-helpers/session-test-helper.ts.tt`) calls `TestRequest.create().cookieJar().signed.set(...)` and raises `Cannot read properties of undefined (reading 'generateKey')`: the request env has no key generator. Rails' template does the same thing (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/test_unit/authentication/templates/test/test_helpers/session_test_helper.rb.tt`), and `ActionDispatch::TestRequest.create` merges `Rails.application.env_config` (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/testing/test_request.rb`).
- `PasswordsController#update` permits `password_confirmation` (`packages/trailties/lib/generators/trails/authentication/templates/app/controllers/passwords-controller.ts.tt:53`), but `hasSecurePassword` defines `passwordConfirmation` (`packages/activemodel/lib/secure-password.ts:166-198`). The update raises `UnknownAttributeError`, so a password reset fails in a generated app. The scaffold generator writes the same name (`packages/trailties/lib/generators/named-base.ts:235`, `tse/scaffold/templates/_form.html.tse.tt:22-23`).

## Acceptance criteria

- The generated sessions and passwords tests pass under `bin/trails test` in a generated app with a root route.
- A password reset through the generated form updates the password.
