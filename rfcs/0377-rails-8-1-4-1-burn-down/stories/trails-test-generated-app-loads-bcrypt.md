---
title: "trails-test-generated-app-loads-bcrypt"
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

In an app generated with `trails new` and then `trails generate authentication`,
`bin/trails test` fails before any test runs:

```text
LoadError: cannot load such file -- bcrypt
 ❯ User.hasSecurePassword activemodel/dist/secure-password.js
 ❯ app/models/user.ts
```

`packages/activemodel/lib/secure-password.ts:55` raises when `TopLevel.BCrypt`
is unset. `packages/bcrypt/lib/index.ts:19` seats it, and the generated
`config/application.ts` loads it through `await Bundler.require(...Trails.groups())`.
Under the vitest runner (vite-node), the model is evaluated with no
`TopLevel.BCrypt` in sight. The likely cause is a second ruby-compat instance,
or the model loading before `Bundler.require`. The same app run as a plain
node script (`authentication-request-cycle.trails.test.ts`) works.

This was found while verifying the test-unit authentication templates
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/test_unit/authentication/`)
from trails#11499. Rails runs those tests in a generated app with `bin/rails test`.

## Acceptance criteria

- `bin/trails test` in a generated app with authentication loads `User` with no
  `LoadError`.
- A trailties test generates such an app and runs its `test/controllers` and
  `test/models`, and the generated sessions and passwords tests pass.
