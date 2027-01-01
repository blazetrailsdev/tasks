---
title: "The option-key report compares a type that names keys and allows others"
status: in-progress
updated: 2027-01-01
rfc: "0486-typed-option-hashes"
cluster: gate
packages: ["parity"]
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

`parity:api` compares the option keys a Ruby body reads with those the TypeScript type declares (`packages/parity/lib/api-compare/options-keys.ts`), and writes `output/options-key-mismatches.json`. It is advisory.

`extractOptionKeys` (`packages/parity/lib/api-compare/extract-ts-api.ts`) returns `null`, "not checkable", for any type with a string index signature. That is right for `Record<string, unknown>`. It also skips `{ includeBlank?: … } & Record<string, unknown>`, which is the shape most types in this RFC have, so a key that was left out is never reported.

## Acceptance criteria

- A type that has both named keys and a string index signature is compared. A Ruby key it does not name is reported as `missingInTs`.
- A type with no named key still counts as not checkable.
- The report's `compared` number goes up, and the PR body gives the number before and after, with the new `missingInTs` rows.
- Each new row for a type this RFC added is fixed in the PR, or the PR says why it is a false positive.
- `packages/parity` tests cover both shapes: an intersection with `Record`, and an index signature in the same type.
- The report stays advisory and `parity:api` percentages do not change.
