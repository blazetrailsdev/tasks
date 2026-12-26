---
title: "expected-file-names-fold-without-an-rb-token-rename"
status: draft
updated: 2026-12-26
rfc: "0332-parity"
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
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/assertion-values.ts:273` folds a `.ts` file name in an expected value onto `.${TOKEN_RENAMES.rb}`. `rb` is a row of trails' own `packages/app-parity/lib/conventions.ts:20`, not an engine default. A repository whose `conventions.tokenRenames` has no `rb` row gets the text `undefined`.

Reproduction, in any repository that uses the published engine with `tokenRenames: { erb: "tse" }`:

- Ruby: `assert_equal "./fake_env.rb", path`
- TypeScript: `expect(path).toBe("./fake_env.ts")`

`parity test --assertions` reports a value mismatch of `s:./fakeEnv.rb` against `s:./fakeEnv.undefined`. Adding `rb: "js"` to `tokenRenames` clears it.

The same line pair is why a test that names its own file cannot match: `caller_test.rb` folds to `callerTest.js` and the ported `caller.test.ts` folds to `caller.test.js`.

## Acceptance criteria

- [ ] With no `rb` row in `tokenRenames`, `.rb` and `.ts` in an expected value fold onto one spelling, and no token contains `undefined`.
- [ ] `<name>_test.rb` and `<name>.test.ts` fold onto one token.
- [ ] A test of each runs with a config that has an empty `tokenRenames`.
