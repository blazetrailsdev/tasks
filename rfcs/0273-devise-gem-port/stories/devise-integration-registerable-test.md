---
title: "devise-integration-registerable-test"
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

`devise-integration-confirmable-recoverable-registerable-test` ported `confirmable_test.rb` and
`recoverable_test.rb` and reached the LOC ceiling. `vendor/devise/v5.0.4/test/integration/registerable_test.rb`
(399 lines, `RegistrationTest` `:5-342` and `ReconfirmableRegistrationTest` `:344-399`) is left whole.

What the port has to work with:

- `packages/devise/test/support/integration.ts` has `signInAsUser`, `findField`, `findButton`, `findLink`,
  `submitForm`, `followRedirects`, `assertTemplate`, `assertCurrentUrl` and `doc`. The file shape to copy is
  `packages/devise/test/integration/recoverable.test.ts`.
- `User.any_instance.stubs(:devise_mailer)` is `vi.spyOn(User.prototype, "deviseMailer")`;
  `Devise::RegistrationsController.any_instance.stubs(:after_sign_up_path_for)` is `vi.spyOn` on
  `RegistrationsController.prototype` (`packages/devise/lib/app/controllers/devise/registrations-controller.ts`),
  as `confirmable.test.ts` does for `afterConfirmationPathFor`.
- Fields are found by their Rails labels ("password confirmation", "current password").
- Path names are kebab-case (`/users/sign-in`); a Rails `'/users/sign_up'` is `/users/sign-up`.
- Form and JSON params use `passwordConfirmation` and `currentPassword`.

## Acceptance criteria

- Every test in `registerable_test.rb` is ported to
  `packages/devise/test/integration/registerable.test.ts` with its Rails name and passes;
  `pnpm parity:test --package devise` shows no missing test for that file.
