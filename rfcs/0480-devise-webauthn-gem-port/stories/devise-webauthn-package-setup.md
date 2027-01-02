---
title: "Scaffold `@blazetrails/devise-webauthn`: pin, modules, routes and test app"
status: done
updated: 2027-01-01
rfc: "0480-devise-webauthn-gem-port"
cluster: devise-webauthn-core
packages:
  - devise-webauthn
deps:
  - "webauthn-package-setup"
deps-rfc: []
est-loc: 650
priority: null
pr: trails#12191
claim: "2027-01-01T23:02:39Z"
assignee: "cbor-port-upstream-skip-fixes-when-released"
blocked-by: null
---

## Context

devise-webauthn 0.6.0 is pinned at `aecb5ec57e14ba5c9e67c48015fbf52e0c6beb00`. `engine.rb` adds two modules
(`passkey_authenticatable`, and `webauthn_two_factor_authenticatable` with `strategy: false`), the helpers and a
`two_factor_token` parameter filter. It also owns `routes.rb`, whose two `Mapper` methods the modules name as their routes, and
`url_helpers.rb`: later stories redirect and post to those paths. The test app is `spec/internal`. The survey did not run its suite.

RFC sections: § 5 to § 7.

## Acceptance criteria

- [ ] The pin, `NOTICE`, `namespaces.ts`, `parity.config.ts` and CI enrolment are done, and `pnpm guards` passes.
- [ ] Upstream's own suite is run once at the pin, and the PR body gives its example count and any failures.
- [ ] `spec/internal` is ported with its schema, and tests run on the SQLite, PostgreSQL and MariaDB lanes.
- [ ] `Devise.addModule` registers both modules, and the second-factor one is not a default strategy.
- [ ] `devisePasskeyAuthentication` and `deviseTwoFactorAuthentication` draw every route upstream's do, and each scoped URL helper returns its path, with a test for each.
- [ ] The token is filtered from logs in both spellings, `twoFactorToken` and `two_factor_token`.
