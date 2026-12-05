---
title: "compare-callees-take-loaded-conventions"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11171
claim: "2026-12-05T22:15:16Z"
assignee: "compare-callees-take-loaded-conventions"
blocked-by: null
closed-reason: null
---

## Context

trails#11160 made `compare.ts#main` and `extract-ts-api.ts#extractPackage`
compare under a loaded config's `Conventions` (`compileConventions` in
`packages/parity/lib/conventions.ts`). The modules `compare.ts` calls into
still read the trails defaults, so a config with its own `tokenRenames`,
`phraseRenames` or `skipGroups` gets trails' answer for these outputs:

- `api-compare/call-args.ts:177,227,254,934,1070-1082,1206,1521`
  (`snakeToCamel`, `rubyMethodToTsIgnoringSkip`)
- `api-compare/param-names.ts:97,236` (`snakeToCamel`)
- `api-compare/literals.ts:8,202,260` (`TOKEN_RENAMES`, `snakeToCamel`)
- `api-compare/naming-taxonomy.ts:233-417` (`snakeToCamel`,
  `rubyMethodToTsIgnoringSkip`)
- `api-compare/operator-order-spelling.ts:24` (`OPERATORS`)

Also, `compare.ts` and `extract-ts-api.ts` hold the active conventions in a
module-level `let`, restored in `try/finally`; once the callees take an
argument, that `let` can be replaced by an explicit parameter.

## Acceptance criteria

- Each listed function takes a `Conventions` argument, passed from
  `compare.ts` / `extract-ts-api.ts`.
- The module-level `let conventions` in both files is gone.
- A fixture config's own `tokenRenames` row changes a call-args or
  param-names result in a test.
- Every gate reports the same counts.
