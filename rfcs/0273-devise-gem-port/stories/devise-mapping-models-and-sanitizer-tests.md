---
title: "devise-mapping-models-and-sanitizer-tests"
status: closed
updated: 2026-12-08
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: duplicate of the test criteria already owned by devise-mapping-and-models-dsl (mapping_test.rb, models_test.rb) and devise-encryptor-token-generator-and-sanitizers (parameter_sanitizer_test.rb); those two stories stay open as the single owners"
---

## Context

The lib halves of `devise-mapping-and-models-dsl` and
`devise-encryptor-token-generator-and-sanitizers` landed with
`devise-module-config-and-orm` (`packages/devise/lib/mapping.ts`, `models.ts`,
`encryptor.ts`, `token-generator.ts`, `parameter-filter.ts`,
`parameter-sanitizer.ts`, all at 100% `parity:api`). Their upstream tests could
not be ported there because every one reads the fixture app:

- `vendor/devise/v5.0.4/test/mapping_test.rb` (136 lines, 21 tests) reads
  `Devise.mappings[:user]`, `[:admin]`, `[:publisher_account]`,
  `[:skip_admin]`, `[:sign_out_via_*]`, which `devise_for` in
  `test/rails_app/config/routes.rb` creates, and the `User` / `Admin` models.
- `vendor/devise/v5.0.4/test/models_test.rb` (155 lines) includes modules into
  `Configurable < User`, `WithValidation < Admin`, … and uses
  `swap_model_config` (`test/support/helpers.rb:72-83`).
- `vendor/devise/v5.0.4/test/parameter_sanitizer_test.rb` (105 lines, 12 tests)
  builds `Devise::ParameterSanitizer.new(User, :user, params)`.

`packages/devise/test/devise.trails.test.ts` covers the same classes without the
app in the meantime. `packages/devise/test/support/helpers.ts` holds only `swap`
and `clearCachedVariables` so far.

Port notes from the lib work: module names and option keys are camelCase
(`"databaseAuthenticatable"`, `signOutVia`, `skipHelpers`), sanitizer actions
are `signIn` / `signUp` / `accountUpdate`, `Mapping`'s memoized readers
(`modules`, `to`, `strategies`, `routes`, `fullpath`) are getters, and
`Mapping.addModule` defines `is<Module>()` predicates.

## Acceptance criteria

- `packages/devise/test/mapping.test.ts`, `models.test.ts` and
  `parameter-sanitizer.test.ts` port the three Rails files with test names
  verbatim, against the mirrored `test/rails_app` models and routes, and pass.
- `pnpm parity:test --package devise --assertions` shows no assertion mismatch
  for the three files.
- Assertions in `devise.trails.test.ts` that the ported Rails tests now cover
  are deleted.
