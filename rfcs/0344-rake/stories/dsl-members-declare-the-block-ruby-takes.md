---
title: "dsl-members-declare-the-block-ruby-takes"
status: draft
updated: 2026-12-31
rfc: "0344-rake"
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

`include()` calls imported from `@blazetrails/ruby-compat` are recorded since `include-and-extend-from-ruby-compat-are-recorded`, so the block comparison now reaches these mixins. `block-param-mismatches.json` gained 12 rows for `rake`. The blocks gate does not hold the package, so nothing fails.

- `packages/rake/lib/loaders/makefile.ts` and `packages/rake/lib/tasklib.ts`, through `Rake::DSL` (`vendor/rake/v13.4.2/lib/rake/dsl_definition.rb:59-92`): `task`, `file`, `file_create`, `directory`, `multitask` and `rule` are written `(*args, &block)`, and the port's `...args` type admits no function.

## Acceptance criteria

- [ ] Each member's signature admits the block Ruby takes, and the rows leave `block-param-mismatches.json`.
