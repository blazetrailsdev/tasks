---
title: "devise: port the devise generators and their tests"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: devise-generators
packages: ["devise", "trailties"]
deps: [devise-views-and-helper]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11361
claim: "2026-12-11T14:44:27Z"
assignee: "devise-generators"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/generators/devise/{install (42), devise (28), views (145),
controllers (46), orm_helpers (36)}_generator.rb`,
`lib/generators/active_record/devise_generator.rb` (119) with its migration
templates, `lib/generators/templates/**` (initializer 316, controllers).
Tests `test/generators/*_test.rb` (~360 lines). Namespaces kebab-case
(`devise:install`, `devise:views`); emitted files are TS.

## Acceptance criteria

- All generators ported; generator tests pass. `generators/mongoid/` per
  RFC Open question 2.
