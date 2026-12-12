---
title: "devise tests: find the confirmation and remember-me fields by their Rails label"
status: in-progress
updated: 2026-12-12
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - human-attribute-name-humanizes-camelcase-attributes
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11371
claim: "2026-12-12T02:07:26Z"
assignee: "devise-integration-confirmable-recoverable-registerable-test"
blocked-by: null
closed-reason: null
---

## Context

Two sites from trails#11368 find a form field by id where devise's tests find it
by label text:

- `packages/devise/test/helpers/devise-helper.test.ts` uses
  `findField("user_passwordConfirmation")` where
  `vendor/devise/v5.0.4/test/helpers/devise_helper_test.rb` has
  `fill_in 'password confirmation'` (both tests).
- `signInAsUser` in `packages/devise/test/support/integration.ts` uses
  `findField("user_rememberMe")` where
  `vendor/devise/v5.0.4/test/support/integration.rb` has `check 'remember me'`.

trails renders those labels as "Passwordconfirmation" and "Rememberme", so the
Rails label does not match. `human-attribute-name-humanizes-camelcase-attributes`
fixes the labels; this story depends on it. The id lookups hide a wrong label
from the tests.

## Acceptance criteria

- The three lookups read `findField("password confirmation")` and
  `findField("remember me")`, as Rails spells them, and the devise helper and
  integration tests pass.
