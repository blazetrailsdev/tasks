---
title: "Chronic.parse names its options"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: other-packages
packages: ["chronic"]
deps: ["form-field-helpers-type-their-options"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12171
claim: "2027-01-01T15:34:17Z"
assignee: "complete-rfc-486-in-one-pr-a47e"
blocked-by: null
closed-reason: null
---

## Context

Chronic has 75 open option parameters, the second most of any package. An app passes options at two of them: `Chronic.parse` (`packages/chronic/lib/chronic.ts:74`) and `Parser.new` (`packages/chronic/lib/parser.ts:52`). The others are handlers and repeaters that receive the same hash.

`vendor/chronic/v0.10.2/lib/chronic/parser.rb` lists the keys in `DEFAULT_OPTIONS` and describes each in the comment on `initialize`: `context`, `now`, `hours24`, `guess`, `ambiguous_time_range`, `endian_precedence`, `ambiguous_year_future_bias`. Internally the parser adds `text`. Other keys are dropped.

`guess` takes a flag, `:end`, `:middle` or `:begin`. `ambiguous_time_range` takes a number or `:none`.

## Acceptance criteria

- One exported type holds the seven keys, and `parse` and `Parser.new` take it. It is open or closed as RFC question 1 settles it.
- The handlers, the repeaters and `Parser#options` take the same type with `text` added, so the package's count falls to zero.
- `DEFAULT_OPTIONS` has that type in place of `Record<string, unknown>`, and the casts on option reads that are no longer needed go.
- `packages/chronic/dx-tests/readme.test-d.ts` covers `context: "past"`, `guess: false`, and `endianPrecedence: 5` rejected.
- No run-time change.
