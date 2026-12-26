---
title: "read-define-helper-string-bodies"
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

`define_helper :instance, <<-END_EVAL` defines methods from a String, so `extract-ruby-api.rb` records none of them:
`walk_literal_string_eval` (`packages/parity/lib/api-compare/extract-ruby-api.rb:4125`) reads only a bare
`module_eval` / `class_eval` whose String has no interpolation.

Two `initialize` bodies are written that way:

- `vendor/state-machines-activemodel/v0.300.0/lib/state_machines/integrations/active_model.rb:356`, inlined into the
  constructor in `packages/activemodel/lib/model.ts`.
- `vendor/state-machines-activerecord/v0.305.0/lib/state_machines/integrations/active_record.rb:1165`, inlined into the
  constructor in `packages/activerecord/lib/base.ts`.

`rails-api.json` has no `def` for either, so `pnpm parity:api:inlined` rejects an `@inlinedFrom` tag on them
("names no Ruby body", `packages/parity/lib/api-compare/lint-inlined-from.ts`), and neither call gate reads the bodies.

At run time the methods land in the machine's `HelperModule`, which has no constant name. The tag needs a name for it.

## Acceptance criteria

- [ ] The extractor records each `def` in a `define_helper` String, with its line span and its calls.
- [ ] Both constructors carry an `@inlinedFrom` tag for the body, and `pnpm parity:api:inlined` checks its citation.
- [ ] The recorded methods add no missing-method or missing-file row to a state_machines package.
