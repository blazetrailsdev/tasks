---
title: "devise-integration-authenticatable-remaining-tests"
status: in-progress
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11375
claim: "2026-12-12T11:17:49Z"
assignee: "devise-integration-authenticatable-remaining-tests"
blocked-by: null
closed-reason: null
---

## Context

The PR that closed `devise-integration-authenticatable-test` ported the test
support (`packages/devise/test/support/integration.ts`: `signInAsUser`,
`signInAsAdmin`, `assertRedirectedTo`, `assertCurrentUrl`, `assertTemplate`,
`doc`, `findField`, `findButton`, `submitForm`, `followRedirects`) and 9 of the
77 tests of `vendor/devise/v5.0.4/test/integration/authenticatable_test.rb` into
`packages/devise/test/integration/authenticatable.test.ts`, and stopped at the
LOC ceiling. 68 tests are left:

- `AuthenticationSanityTest`: "signed in as user should not be able to access
  admins actions", "sign out as user should also sign out admin ...", "sign out
  as admin should also sign out user ..." and the four tests from
  "authenticated admin should not be able to sign as admin again" (`:107`) to
  "scope uses custom failure app" (`:138`).
- Every later class: `AuthenticationRoutesRestrictions`,
  `AuthenticationRedirectTest`, `AuthenticationSessionTest`,
  `AuthenticationWithScopedViewsTest`, `AuthenticationOthersTest`,
  `AuthenticationKeysTest`, `AuthenticationRequestKeysTest`,
  `AuthenticationSignOutViaTest`, `DoubleAuthenticationRedirectTest`,
  `DoubleSignOutRedirectTest`.

The seven sanity tests were ported and passed before they were cut for size.

What the port meets:

- `packages/devise/test/trails-app/config/routes.ts` calls
  `(admin as { isActive(): boolean }).isActive()` where `routes.rb` has
  `admin.active?`, a generated attribute predicate: that is the `hasActive`
  getter (CLAUDE.md, "A `?` or `_` in a name"), so the `/private/active` and
  `/dashboard/active` routes raise.
- `AuthenticationWithScopedViewsTest` needs the fixture view
  `test/rails_app/app/views/users/sessions/new.html.erb` ("Special user view").
  `assert_raise Webrat::NotFoundError` is the step's `queryAll*` query with
  `toHaveLength(0)` (CONTRIBUTING.md, "Porting a webrat call").
- "redirect from warden respects i18n locale" reads `support/locale/pt-BR.yml`.
- A template is named in kebab-case: `home/user-dashboard`.

## Acceptance criteria

- Every test listed above is ported with its Rails name and passes;
  `pnpm parity:test --package devise` shows no missing test in
  `integration/authenticatable_test.rb`.
- `routes.ts` reads the `active?` predicate as `hasActive`.
