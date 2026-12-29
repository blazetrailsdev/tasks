---
title: "trails generate aasm"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-tools
packages: ["aasm"]
deps: ["aasm-activerecord-persistence"]
deps-rfc: []
est-loc: 160
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-generator"
blocked-by: null
closed-reason: null
---

## Context

`trails generate aasm Job [column]` adds the state column in a migration, creates the model if
there is none, and puts an empty `aasm` block in it. It is found through `hookFor("orm")`, as in
`packages/devise/lib/generators/devise/devise-generator.ts`.

The block needs an `import` line as well, which the Ruby version does not.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/lib/generators/aasm/`:

- `aasm_generator.rb` (12 lines)
- `orm_helpers.rb` (33 lines)

`vendor/aasm/v6.0.0/lib/generators/active_record/`:

- `aasm_generator.rb` (33 lines)

`vendor/aasm/v6.0.0/lib/generators/active_record/templates/`:

- `migration.rb` (8 lines)
- `migration_existing.rb` (5 lines)

`vendor/aasm/v6.0.0/spec/generators/`:

- `active_record_generator_spec.rb` (43 lines, 7 tests)

## Acceptance criteria

- [ ] The generated model and migration type-check and run.
- [ ] `trailties` is an optional peer dependency.
- [ ] Every test above is ported under its upstream name and passes.
