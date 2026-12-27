---
title: "Tests level: Minitest and RSpec extraction"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11934
claim: "2026-12-27T12:18:45Z"
assignee: "app-migration-tests-level-rspec"
blocked-by: null
closed-reason: null
---

## Context

`extract-ruby-app.rb:34-51` recognizes only Minitest (`def test_*`, `test "…"`);
RFC 0263 turns the tests surface off for `spec/` apps. Names are matched to
Vitest titles with `normalize` from `packages/parity/lib/test-compare/compare.ts`.

## Acceptance criteria

- [ ] `spec/**/*_spec.rb` is extracted: nested `describe` / `context` / `it` /
      `specify` / `scenario`, joined per RFC Open question 2, with
      `shared_examples` / `it_behaves_like` expanded where the name is literal.
- [ ] Interpolated or dynamic names are counted as missing until ported, as the
      Minitest path does (`interpolationPattern`, `app-compare.ts:57`).
- [ ] The tests level sub-divides by the level of the file under test
      (`spec/models` → models, `test/controllers` → controllers).
- [ ] Fixture tests cover an RSpec file with shared examples and nested contexts.
- [ ] Config: `levels.tests.framework` is `minitest`, `rspec` or `auto`
      (default, detects `test/` and `spec/`); `levels.tests.nameJoin` picks the
      RSpec name joining rule from Open question 2.
