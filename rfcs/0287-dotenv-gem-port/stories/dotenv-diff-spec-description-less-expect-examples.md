---
title: "dotenv-diff-spec-description-less-expect-examples"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11674
claim: "2026-12-21T16:20:25Z"
assignee: "dotenv-diff-spec-description-less-expect-examples"
blocked-by: null
closed-reason: null
---

# Name description-less `it { expect(...) }` examples in extract-ruby-tests.rb

## Context

`packages/parity/lib/test-compare/extract-ruby-tests.rb:888-904`
(`generated_description`) names a description-less RSpec example only when its
single statement is `is_expected.to …`. dotenv's
`vendor/dotenv/v3.2.0/spec/dotenv/diff_spec.rb:12-48` writes all 20 of its
examples as `it { expect(subject.added).to eq({}) }`, so
`process_it_paren` (`extract-ruby-tests.rb:858`) returns before recording them
and `parity:test` sees 0 tests in `diff_spec.rb`. trails ported them in
`packages/dotenv/test/dotenv/diff-spec.test.ts`, each named by its source text
(`expect(subject.added).to eq({})`), because the RSpec-generated description
(`is expected to eq {}`) repeats inside one context and cannot name them apart.

## Acceptance criteria

- [ ] `generated_description` also names a single-statement
      `expect(<expr>).to <matcher>` (and `not_to` / `to_not`) example, so the
      20 diff_spec examples are extracted with unique names.
- [ ] The chosen name matches what `diff-spec.test.ts` uses, or that file's
      names are updated to the extractor's, and `pnpm parity:test` credits all
      20 under `dotenv/diff_spec.rb`.
- [ ] Every other package's extracted test count changes only by examples newly
      named, checked by diffing `rails-tests.json` before and after.
