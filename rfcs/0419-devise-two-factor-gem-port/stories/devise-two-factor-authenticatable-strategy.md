---
title: "devise-two-factor: port the sign-in strategy, with tests that every bad code is refused"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-core
packages: ["devise-two-factor"]
deps: ["devise-two-factor-test-app"]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11831
claim: "2026-12-25T00:32:54Z"
assignee: "devise-two-factor-authenticatable-strategy"
blocked-by: null
---

## Context

Completes the smallest useful slice (RFC § Rollout). RFC § Design 2, 3, 4 and 9.

`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/strategies/two_factor_authenticatable.rb`
(37 lines). Upstream has no test for it.

RFC § Design 2 traces the awaits in Devise and Warden with their `file:line`. The
chain is sound; a missing `await` in this file is the risk. In a prototype, removing
the one before `this.validate(...)` signed users in with no code.

## Acceptance criteria

- [ ] The strategy ports line by line, and awaits the lookup, `this.validate(...)`,
      `super.authenticateBang()` and the code check.
- [ ] Tests sign in with a request to the `devise-two-factor-test-app` app, on all three
      databases.
- [ ] For a user who needs a code, with the right password, each of these fails to
      sign in: no code; an empty code; a blank code; a wrong code; a used code; an
      expired code; a code from beyond the drift; an array, an object and a number.
- [ ] The right password with a valid code signs in. A wrong password with a valid
      code does not, and that code is then used up.
- [ ] `user[otp_attempt]` counts as no code.
- [ ] A user without `otp_required_for_login` signs in with a password alone.
- [ ] HTTP Basic sign-in without a code in the params is refused for a user who needs
      one.
- [ ] A failure leaves the strategy un-halted, so the next one runs. A success halts.
- [ ] With Lockable, failed codes count and lock the account, and a locked user with a
      valid code stays out.
- [ ] Paranoid mode answers `:invalid` for an unknown user and hashes the password
      once. Without it, the answer is `:not_found_in_database`.
- [ ] A test named for the bypass shows that also listing
      `databaseAuthenticatable` lets a password alone sign in. The README says so near
      the top.
- [ ] The PR body lists each `await` in the model and strategy, and the test that fails
      when it is removed.

## Definition of done

A test that calls the strategy's methods directly does not count for the refusals:
they must go through Warden and a request.
