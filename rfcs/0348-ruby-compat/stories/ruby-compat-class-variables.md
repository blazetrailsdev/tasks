---
title: "ruby-compat-class-variables"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new feature"
---

## Context

`DidYouMean::VariableNameChecker#initialize`
(`vendor/did_you_mean/v1.6.3/lib/did_you_mean/spell_checkers/name_error_checkers/variable_name_checker.rb:76-85`)
reads `receiver.class.class_variables`, plus `receiver.class_variables` when the
receiver is a Module. ruby-compat has no `Module#class_variables`
(`rb_mod_class_variables`, `vendor/ruby/v3.3.11/variable.c`) and no class-variable
storage, so the trails port
(`packages/did-you-mean/lib/spell-checkers/name-error-checkers/variable-name-checker.ts`)
sets `cvarNames = []`, receipted
`@missingRailsCall class_variables — CONVERGEABLE ruby-compat-class-variables`.
`test_corrections_include_class_variable_name`
(`vendor/did_you_mean/v1.6.3/test/spell_checking/test_variable_name_check.rb:118-125`)
stays unported on this.

## Acceptance criteria

- Decide how a Ruby `@@cvar` is held in trails (or rule it PERMANENT with the operator).
- If ported: `rbModClassVariables` in ruby-compat; `VariableNameChecker` reads it
  for `receiver.class` and, for a Module receiver, the receiver; receipt removed;
  `test_corrections_include_class_variable_name` ported.
