---
title: "Vendor Kaminari 1.3.3 and scaffold @blazetrails/kaminari"
status: draft
updated: 2026-12-08
rfc: "0000-pagy-kaminari-port"
cluster: km-core
packages: ["kaminari"]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §1, §4. Add the `vendor/sources.ts` entry (tag `v1.3.3`, comment citing this RFC), create `packages/kaminari`, enroll it in `parity:api`/`parity:test`. Port `core.rb`, `config.rb`, `exceptions.rb`, `engine.rb`, `railtie.rb`, the version files, and `test/fake_app` + `test_helper.rb` to `test/fake-app`.

## Acceptance criteria

- `config/config_test.rb` (14 tests) passes.
- `parity:api` and `parity:test` list `kaminari`.
