---
title: "devise: port 21 missing tests across 7 files"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: devise-tests
packages:
  - "devise"
deps: []
deps-rfc: []
est-loc: 294
priority: null
pr: trails#11610
claim: "2026-12-20T02:39:10Z"
assignee: "devise-api-missing-generators-mongoid-devise-generator-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package devise --missing --cached` on trails `3d2c9df2a7` reports these 21 Ruby tests with no TS counterpart.

- `failure_app_test.rb → failure-app.test.ts`
  - uses default hardcoded responder error_status for the status code since responders version does not support configuring it
  - users default hardcoded responder redirect_status for the status code since responders version does not support configuring it
- `controllers/inherited_controller_i18n_messages_test.rb → controllers/inherited-controller-i18n-messages.test.ts`
  - i18n scope
  - i18n scope
- `controllers/helper_methods_test.rb → controllers/helper-methods.test.ts`
  - includes Devise::Controllers::Helpers
  - does not respond_to helper or helper_method
  - defines methods like current_user
- `controllers/load_hooks_controller_test.rb → controllers/load-hooks-controller.test.ts`
  - load hook called when controller is loaded
- `delegator_test.rb → delegator.test.ts`
  - failure_app returns default failure app if no warden options in env
  - failure_app returns default failure app if no scope in warden options
  - failure_app returns associated failure app by scope in the given environment
- `generators/mongoid_generator_test.rb → generators/mongoid-generator.test.ts`
  - all files are properly created
  - all files are properly deleted
- `omniauth/config_test.rb → omniauth/config.test.ts`
  - strategy_name returns provider if no options given
  - strategy_name returns provider if no name option are given
  - returns name option when have a name
  - finds contrib strategies
  - finds the strategy in OmniAuth's list by name
  - finds the strategy in OmniAuth's list by class name
  - raises an error if strategy cannot be found
  - allows the user to define a custom require path

## Acceptance criteria

- [ ] Port every listed test into its convention TS file, fixing source where the ported test fails.
- [ ] A test that cannot run on Node gets `PERMANENT-SKIP` with a docs/porting/runtime-facts.md reason instead.
- [ ] `pnpm parity:test --package devise --missing` no longer lists any of them.
