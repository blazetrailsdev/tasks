---
title: "Create @blazetrails/state-machines with matchers, errors and option checks"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-setup
packages: ["state-machines"]
deps: ["state-machines-vendor-sources"]
deps-rfc: []
est-loc: 580
priority: null
pr: trails#11860
claim: "2026-12-25T19:02:44Z"
assignee: "state-machines-package-setup"
blocked-by: null
closed-reason: null
---

## Context

The package, and the files that need no `Machine`. It depends only on `ruby-compat` and `did-you-mean`, both ports of what ships with Ruby.

`AllMatcher#-` is ported as its upstream alias, `except`.

`InvalidTransition` and the other errors that take a machine are tested in the
invalid-transition specs, once there is one.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/`:

- `state_machines.rb` (4 lines)

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `core.rb` (25 lines)
- `core_ext.rb` (1 line)
- `version.rb` (3 lines)
- `options_validator.rb` (33 lines)
- `error.rb` (94 lines)
- `matcher.rb` (55 lines)
- `matcher_helpers.rb` (11 lines)

`vendor/state-machines/v0.306.0/test/unit/assertions/`:

- `options_validator_exclusive_keys_test.rb` (23 lines, 5 tests)
- `options_validator_test.rb` (15 lines, 3 tests)

`vendor/state-machines/v0.306.0/test/unit/matcher/`:

- `all_matcher_test.rb` (23 lines, 5 tests)
- `blacklist_matcher_test.rb` (23 lines, 5 tests)
- `loopback_matcher_test.rb` (21 lines, 5 tests)
- `matcher_by_default_test.rb` (12 lines, 2 tests)
- `matcher_with_multiple_values_test.rb` (12 lines, 2 tests)
- `matcher_with_value_test.rb` (12 lines, 2 tests)
- `whitelist_matcher_test.rb` (23 lines, 5 tests)

`vendor/state-machines/v0.306.0/test/unit/matcher_helpers/`:

- `matcher_helpers_all_test.rb` (10 lines, 1 test)
- `matcher_helpers_any_test.rb` (10 lines, 1 test)
- `matcher_helpers_same_test.rb` (10 lines, 1 test)

`vendor/state-machines/v0.306.0/test/`:

- `test_helper.rb` (13 lines)

## Acceptance criteria

- [ ] `packages/state-machines` exists, is published, and depends only on `@blazetrails/ruby-compat` and `@blazetrails/did-you-mean` (Ruby's bundled `did_you_mean`, which `test_helper.rb` uses to suggest a refusal reason).
- [ ] `compareApi` and `compareTests` are on, and `pnpm guards` is green.
- [ ] `syntax_validator.rb` is a `PERMANENT` `unportedFiles` row, with the ruling in `packages/state-machines/CLAUDE.md`.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
