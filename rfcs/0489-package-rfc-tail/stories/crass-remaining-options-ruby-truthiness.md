---
title: "crass: read the remaining options with Ruby truthiness"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

Crass tests its option values with Ruby truthiness, so `0` and `""` turn an option on. trails#11912 converged `preserveComments` and `preserveHacks` in `packages/crass/lib/tokenizer.ts` with `rtest`. Four reads still use JS semantics:

- `packages/crass/lib/tokenizer.ts:202`, `this._options.unicodeRanges &&` (`vendor/crass/v1.0.10/lib/crass/tokenizer.rb:235`, `if @options[:unicode_ranges] && ...`).
- `packages/crass/lib/parser.ts`, `stringify`: `if (!options.excludeComments)` (`vendor/crass/v1.0.10/lib/crass/parser.rb:418`, `unless options[:exclude_comments]`).
- `packages/crass/lib/parser.ts`, `parseProperties`-side declaration loop: `if (!options.strict)` (`parser.rb:830`, `unless options[:strict]`).
- `packages/crass/lib/parser.ts`, constructor: `options.maximumDepth ?? Parser.DEFAULT_MAXIMUM_DEPTH` (`parser.rb:676`, `options[:maximum_depth] || DEFAULT_MAXIMUM_DEPTH`). Ruby's `||` also takes the default for `false`; `??` keeps `false`.

## Acceptance criteria

- [ ] `unicodeRanges`, `excludeComments` and `strict` are read with Ruby truthiness (`rtest`).
- [ ] `maximumDepth` falls back to the default for `null`, `undefined` and `false`, and keeps `0`.
- [ ] `packages/crass/test/*.trails.test.ts` covers each with `0`, and `maximumDepth` with `false`; each test fails before the change.
