---
title: "Vendor Pagy 43.8.9 and scaffold @blazetrails/pagy"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-core
packages: ["pagy"]
deps: []
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11300
claim: "2026-12-09T18:19:28Z"
assignee: "pagy-vendor-and-package"
blocked-by: null
closed-reason: null
---

## Context

RFC §1, §3. `vendor/sources.ts` entry (tag `43.8.9`), `packages/pagy`, parity enrollment. Port `pagy.rb` (autoloads as lazy imports), `classes/exceptions.rb`, `abilities/configurable.rb`, `helpers/loaders.rb`, `deprecated.rb`, `next.rb`, and `gem/config/pagy.rb` as a TS initializer template. Port the test support (`test/test_helper.rb`, `test/unit/test_helper.rb`, `test/unit/helpers/*`). Add `extraTestPaths` to `vendor/sources.ts` and the `parity:test` extractor (~80 LOC) and set `extraTestPaths: ["test/api"]`.

## Acceptance criteria

- `exceptions_test` (6) and `loaders_test` (4) pass.
- `parity:test` lists the `test/api` files and no `test/e2e` file.
