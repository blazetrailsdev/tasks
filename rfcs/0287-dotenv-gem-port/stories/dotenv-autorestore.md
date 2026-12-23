---
title: "Port dotenv/autorestore, its Minitest file and the railtie's autorestore specs"
status: in-progress
updated: 2026-12-23
rfc: "0287-dotenv-gem-port"
cluster: dotenv-trails
packages: ["dotenv"]
deps: ["dotenv-trails-railtie", "dotenv-save-restore-modify"]
deps-rfc: []
est-loc: 320
priority: null
pr: trails#11733
claim: "2026-12-23T00:41:44Z"
assignee: "dotenv-trails-railtie"
blocked-by: null
closed-reason: null
---

## Context

RFC open question 2, which must be answered before this story is claimed.
`vendor/dotenv/v3.2.0/lib/dotenv/autorestore.rb:1-29` restores `ENV` between
tests, and has two arms:

- RSpec (`:3-11`): `before(:suite) { Dotenv.save }` and
  `after { Dotenv.restore }`, when `RSpec.configure` is defined.
- ActiveSupport (`:13-29`): on `:active_support_test_case`, a `setup` that
  saves and a `teardown` that restores, rescuing `ThreadError` to `warn` its
  message and, when `Dotenv::Rails` is defined, `"Set
\`config.dotenv.autorestore = false\` in \`config/initializers/test.rb\`"`.

The railtie requires the file from its `"dotenv.autorestore"` initializer when
`autorestore` is true (`vendor/dotenv/v3.2.0/lib/dotenv/rails.rb:103-105`),
which defaults to `env.test?` with neither ClimateControl nor IceAge defined
(`:37`).

Tests: `vendor/dotenv/v3.2.0/test/autorestore_test.rb:1-18` (restores ENV
between tests, part 1; restores ENV between tests, part 2 — each asserts
`ENV["DOTENV"]` is nil and then sets it), and `describe "autorestore"` in
`vendor/dotenv/v3.2.0/spec/dotenv/rails_spec.rb:164-195` (is loaded if
RAILS_ENV=test; is not loaded if RAILS_ENV=development; is not loaded if
autorestore set to false; is not loaded if ClimateControl is defined; is not
loaded if IceAge is defined).

activesupport has `TestCase.setup` / `teardown`
(`packages/activesupport/lib/test-case.ts:71-72`).

## Acceptance criteria

- [ ] `lib/autorestore.ts` ports the ActiveSupport arm as written, including
      the `ThreadError` rescue and both `warn` lines.
- [ ] The RSpec arm is ported per the answer to open question 2. If it is
      translated onto Vitest, it registers `beforeAll` / `afterEach` only when
      Vitest is the running framework, and importing the file outside a test
      run does nothing and does not load Vitest.
- [ ] `import "@blazetrails/dotenv/autorestore"` in a Vitest setup file
      restores `ENV` after each test; the package's own test setup uses it, as
      `spec_helper.rb:2` does, replacing the interim setup code from
      `dotenv-load-and-overwrite`.
- [ ] The two Minitest tests are ported, in the test path
      `dotenv-vendor-gem` recorded for `test/autorestore_test.rb`, and
      `parity:test` credits them.
- [ ] The five railtie examples are added to `test/dotenv/trails-spec.test.ts`. Where the
      spec expects `require` to be received with `"dotenv/autorestore"`, the
      port observes the initializer's `import()` of that module.
- [ ] The `rails` → `trails` token rename applies to the test names
      ("is loaded if TRAILS_ENV=test").

## Verification

```sh
pnpm vitest run packages/dotenv/test
pnpm parity:changed
```
