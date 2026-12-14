---
title: "trailties-test-railtie-and-engine-small-files-remainder"
status: in-progress
updated: 2026-12-13
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11409
claim: "2026-12-13T21:21:00Z"
assignee: "trailties-test-railtie-and-engine-small-files-remainder"
blocked-by: null
closed-reason: null
---

## Context

`trailties-test-railtie-and-engine-small-files-rest` ported nine of the ten Miss rows of
`vendor/rails/v8.0.5.2/railties/test/railties/railtie_test.rb` into
`packages/trailties/test/trailties/trailtie.test.ts`. Still Miss:

- `railtie_test.rb:249` "rake environment can be called in the ralitie": loads `rails/tasks/engine.rake`
  with `APP_RAKEFILE`; trails has no engine Rakefile harness.
- `vendor/rails/v8.0.5.2/railties/test/engine/lazy_route_set_test.rb`: engine variants (`:24`, `:38`, `:75`, `:97`),
  `polymorphic_url` (`:55`), `railties can access lazy routes` (`:109`); need a mounted `Plugin::Engine` on the
  isolation harness (`packages/trailties/test/support/isolation/abstract-unit.ts`).
- `railties/mounted_engine_test.rb` (3), `engine_test.rb` (2), `engine/commands_test.rb` (6), `engine/test_test.rb` (1):
  run commands inside a generated plugin; no plugin harness yet.

## Acceptance criteria

- [ ] Every listed Rails test matched in `pnpm parity:test -- --package trailties`.
- [ ] No new `it.skip` without a `PERMANENT-SKIP:` receipt naming a CLAUDE.md section.
