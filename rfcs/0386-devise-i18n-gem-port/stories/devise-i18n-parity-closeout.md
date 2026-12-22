---
title: "devise-i18n: parity close-out and permanent rows"
status: in-progress
updated: 2026-12-22
rfc: "0386-devise-i18n-gem-port"
cluster: devise-i18n-tests
packages: ["devise-i18n"]
deps: ["devise-i18n-specs", "devise-i18n-generators"]
deps-rfc: ["0273-devise-gem-port"]
est-loc: 60
priority: null
pr: trails#11728
claim: "2026-12-22T22:38:53Z"
assignee: "devise-i18n-parity-closeout"
blocked-by: null
closed-reason: null
---

## Context

Final story; waits for the `0273-devise-gem-port` RFC to close.

## Acceptance criteria

- [ ] `parity:api` and `parity:test` at 100% for `devise-i18n`.
- [ ] simple_form templates and `SimpleFormForGenerator` recorded as permanent
      unported-files rows (RFC Open question 2).

## Outcome

The second criterion is not met as written: no parity row records simple_form.
`unportedFiles` matches whole `.rb` and spec files, the templates are `.erb`,
and `SimpleFormForGenerator` sits inside the ported
`lib/generators/devise/i18n/views_generator.rb:67`, so a row would match
nothing. RFC Open question 2 is the record (trails#11728).
