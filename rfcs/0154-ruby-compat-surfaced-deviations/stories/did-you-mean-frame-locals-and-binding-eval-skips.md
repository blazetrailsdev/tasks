---
title: "did-you-mean: rule or converge the local-variable and binding-eval skips"
status: closed
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "PERMANENT: operator ruled on 2026-12-07 (trails#11229) that did-you-mean's remaining variable-name tests (frame locals, class variables, binding eval) are unported; listed in packages/did-you-mean/parity/unported-files.ts."
---

## Context

trails#11229 parked two did-you-mean tests as `PERMANENT-SKIP` in
`packages/did-you-mean/test/spell-checking/test-variable-name-check.test.ts`, with
no ratified CLAUDE.md section or operator ruling:

- `test_corrections_include_local_variable_name`
  (`vendor/did_you_mean/v1.6.3/test/spell_checking/test_variable_name_check.rb:55-63`),
  which needs `NameError#local_variables` (`variable_name_checker.rb:70`), the raising frame's locals.
- `test_exclude_duplicates_with_same_name` (`:133-143`), which `eval`s a heredoc
  against `binding`.

## Acceptance criteria

- Either the operator rules frame locals / binding `eval` permanently unportable and
  it is ratified under CLAUDE.md "Runtime facts Node does not expose", which the
  two skip lines then cite, or
- a convergence shape is chosen: a NameError raised by trails code carrying
  `localVariables()` (the port already reads it via `rbObjRespondTo` at
  `variable-name-checker.ts`), with both tests un-skipped and run as the Rails bodies.
