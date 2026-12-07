---
title: "did-you-mean-class-variable-names"
status: closed
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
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
closed-reason: "PERMANENT: operator ruled on 2026-12-07 (trails#11229) that did-you-mean's remaining variable-name tests (frame locals, class variables, binding eval) are unported; listed in packages/did-you-mean/parity/unported-files.ts."
---

## Context

`DidYouMean::VariableNameChecker#initialize` reads class variables
(`vendor/did_you_mean/v1.6.3/lib/did_you_mean/spell_checkers/name_error_checkers/variable_name_checker.rb:75-76`):
`receiver.class.class_variables`, plus `receiver.class_variables` when the receiver is a Module.
The port (`packages/did-you-mean/lib/spell-checkers/name-error-checkers/variable-name-checker.ts`)
sets `cvarNames = []`, because ruby-compat has no class-variable model. `@ivar`s
already have one (`rbObjIvarSet` / `rbObjInstanceVariables` in `packages/ruby-compat/lib/object.ts`).

`test_corrections_include_class_variable_name`
(`vendor/did_you_mean/v1.6.3/test/spell_checking/test_variable_name_check.rb:119-126`) is parked
`it.skip` under `// BLOCKED: did-you-mean-class-variable-names` in
`packages/did-you-mean/test/spell-checking/test-variable-name-check.test.ts`.

## Acceptance criteria

- ruby-compat ports `Module#class_variable_set` / `class_variable_get` / `class_variables`
  (`rb_mod_cvar_set`, `rb_mod_cvar_get`, `rb_mod_class_variables`, `vendor/ruby/v3.3.11/object.c`)
  over a per-class store, the `@@`-name analogue of the ivar fields.
- `VariableNameChecker` reads `cvar_names` as Ruby does at `:75-76`.
- The parked test runs as the Rails body and passes.
