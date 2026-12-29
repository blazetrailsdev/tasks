---
title: "app-parity-reads-minitest-spec-blocks"
status: in-progress
updated: 2026-12-29
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12042
claim: "2026-12-29T22:15:43Z"
assignee: "app-migration-readiness-mixed-shallow-nesting"
blocked-by: null
closed-reason: null
---

# Read Minitest describe and it blocks under test/

## Context

`AppVisitor` (`packages/app-parity/lib/extract-ruby-app.rb`) reads a file under `test/` for `test "..."` calls and `def test_*` only. `isSpec` (`packages/app-parity/lib/levels.ts`) sends a file to `SpecVisitor` when its name ends in `_spec.rb` or it is under `spec/`, and `joinSpecs` (`packages/app-parity/lib/rspec.ts`) drops the examples of a file not named `_spec.rb`. So a suite written with Minitest::Spec (`describe` / `it` in `test/foo_test.rb`) counts as having no tests: the `tests` level leaves it out, and `trails-parity gem init` writes no stubs for it.

## Acceptance criteria

- [ ] `describe` / `it` blocks in a `test/**/*_test.rb` or `test/**/test_*.rb` file are items of the `tests` level, named by their nesting, together with the file's `def test_*` and `test "..."` ones.
- [ ] `trails-parity scaffold` and `trails-parity gem init` stub them.
- [ ] A test covers a file that mixes both styles. The line in `packages/app-parity/README.md` that says they are not read is removed.
