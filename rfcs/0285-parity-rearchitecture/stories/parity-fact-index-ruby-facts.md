---
title: "Fact index: the Ruby side is re-shaped into facts from the existing extractors"
status: in-progress
updated: 2026-12-09
rfc: "0285-parity-rearchitecture"
cluster: index
packages: [parity]
deps:
  - parity-fact-index-schema-and-query-api
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11301
claim: "2026-12-09T18:30:23Z"
assignee: "parity-fact-index-ruby-facts"
blocked-by: null
closed-reason: null
---

## Context

The Ruby extractors are `.rb` subprocesses: `packages/parity/lib/api-compare/extract-ruby-api.rb`
(with its mtime gate at `:80-85` and `:140-144`), `extract-key-reads.rb`, `extract-return-uses.rb`, and
`packages/parity/lib/test-compare/extract-ruby-tests.rb`. `ruby-extract.ts` (52 lines) wraps the first.
They stay as they are (RFC Non-goals).

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] `lib/engine/extract/ruby.ts` runs the existing extractors and turns their output into `class`, `member`, `call`, `callArgs`, `arm` and `test` facts per Ruby source file.
- [ ] The facts equal those the manifest adapter derives from `rails-api.json` and `rails-tests.json`; tested on the fixture config root.
- [ ] The per-class `ivars` and the include graph that `rails-api.json` carries are available as facts.
- [ ] No `.rb` file is edited.
