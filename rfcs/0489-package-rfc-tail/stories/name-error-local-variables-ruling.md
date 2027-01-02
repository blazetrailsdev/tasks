---
title: "name-error-local-variables-ruling"
status: closed
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["did-you-mean"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: "PERMANENT: already ruled. The operator ruled on 2026-12-07 (trails#11229) that did-you-mean's frame-local, class-variable and binding-eval tests are unported; origin/main packages/did-you-mean/parity.config.ts:38-43 lists both tests this story names ('corrections include local variable name', 'exclude duplicates with same name') under that ruling. Duplicate of did-you-mean-frame-locals-and-binding-eval-skips (RFC 0154), closed PERMANENT for the same reason."
---

## Context

`DidYouMean::VariableNameChecker#initialize`
(`vendor/did_you_mean/v1.6.3/lib/did_you_mean/spell_checkers/name_error_checkers/variable_name_checker.rb:76-78`)
reads `exception.local_variables` when the exception answers it. MRI's
`NameError#local_variables` (`name_err_local_variables`, `vendor/ruby/v3.3.11/error.c`)
reads the raising frame's iseq locals. ruby-compat's `NameError` has no
`localVariables`, and a JS frame exposes no locals, so the trails port
(`packages/did-you-mean/lib/spell-checkers/name-error-checkers/variable-name-checker.ts`)
keeps the `respond_to?` arm and answers `[]`.

Two Rails tests turn on it and are unported:
`test_corrections_include_local_variable_name` and
`test_exclude_duplicates_with_same_name`
(`vendor/did_you_mean/v1.6.3/test/spell_checking/test_variable_name_check.rb:55-64`, `:138-148`).

## Acceptance criteria

- Operator ruling: either ratify "a JS frame exposes no locals" under CLAUDE.md
  § "Runtime facts Node does not expose" and park both tests as `it.skip`
  under a `PERMANENT-SKIP:` line, or decide a mechanism (e.g. a
  `localVariables` the raiser supplies to `NameError`) and port both tests.
