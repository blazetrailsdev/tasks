---
title: "no-unnecessary-type-assertion autofix narrows widening casts in destructured defaults"
status: in-progress
updated: 2026-12-09
rfc: "0125-typescript-7-ground-floor"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11293
claim: "2026-12-09T14:38:11Z"
assignee: "bump-ts7-nightly-for-typescript-eslint-tsgo-backend"
blocked-by: null
closed-reason: null
---

## Context

On trails#11080, lint-staged's `eslint --fix` (TypeScript 6, `@typescript-eslint/no-unnecessary-type-assertion`) stripped `fallback = null as unknown` / `false as unknown` from the destructured option defaults of `Psych.unsafeLoad` / `safeLoad` / `load` (`packages/ruby-compat/lib/psych.ts`, Ruby `ext/psych/lib/psych.rb:271,322,368`). TypeScript 7 then inferred `fallback: null`, and `packages/ruby-compat/test/psych.trails.test.ts:148,150` (`fallback: {}`) failed `pnpm typecheck`. The rule reports the widening cast as unnecessary even on the untouched main file (`npx eslint packages/ruby-compat/lib/psych.ts` gives 5 warnings), so any commit touching a file with this shape silently narrows a public signature. trails#11080 worked around it with a typed options parameter.

## Acceptance criteria

- Find every `= <literal> as <wider type>` default in a destructured parameter that the rule reports, across the repo.
- Stop the autofix from narrowing them: either the rule config ignores widening casts in a parameter default, or each site moves to a typed parameter.
- A test or lint fixture pins that `x = null as unknown` in a destructured default is not reported.
