---
title: "test-compare: a top-level constant-form RSpec describe is dropped from the path"
status: draft
updated: 2026-10-02
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["parity", "bcrypt"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trails#8402, which enrolled `bcrypt-ruby`'s RSpec suite in `parity:test`.
`packages/parity/lib/test-compare/extract-ruby-tests.rb` builds a test's describe path from `describe "string"`
blocks only (`process_method_add_block`, the `when "describe"` arm). Two RSpec forms are dropped from
the path, so the ported TS file has to nest the way the extractor reports instead of the way the spec
reads:

1. **`context "..." do`** is not read as a describe at all. `vendor/bcrypt-ruby/v3.1.20/spec/bcrypt/engine_spec.rb:6`
   (`context 'a tiny upper time limit provided' do`) is flattened away, and
   `packages/bcrypt/test/engine.test.ts` had to drop that `describe` to match. Thirteen spec files under
   `vendor/thor/v1.5.0/spec` and `vendor/rack-test/v2.2.0/spec` use `context`
   (`grep -rlE "^\s*context " vendor/thor/v1.5.0/spec vendor/rack-test/v2.2.0/spec`).
2. **A top-level constant-form `describe`** (`describe Thor::Actions do`) contributes no segment.
   trails#8402 made a constant `describe` push its name only when NESTED inside another describe
   (`desc ||= const_name_from_args(inner[2]) unless @describe_stack.empty?`), to leave thor's and
   rack-test's paths as they were.

Both are measurement gaps, not port gaps: RSpec treats `context` as an alias of `describe`, and a
constant describe names its group by the constant.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `context` pushes onto the describe stack as `describe` does (`packages/parity/lib/test-compare/extract-ruby-tests.rb:401`, trails#8480), tested in `packages/parity/test/test-compare/rspec-context.test.ts`.
- `packages/bcrypt/test/engine.test.ts:7` carries the `a tiny upper time limit provided` describe again.

## Acceptance criteria

- [ ] A top-level constant-form `describe` pushes the constant's name; the `unless @describe_stack.empty?` guard (`extract-ruby-tests.rb:404`) is gone, with an extractor test.
- [ ] The thor and rack-test TS test files are re-nested to match, so `pnpm parity:test`'s matched counts and `wrong describe` total are no worse than before (both numbers in the PR body).

## Verification

```bash
pnpm parity:test && pnpm parity:test:assertions && pnpm vitest run packages/parity/test/test-compare
```

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The top-level constant form is still dropped (`extract-ruby-tests.rb:406`).
