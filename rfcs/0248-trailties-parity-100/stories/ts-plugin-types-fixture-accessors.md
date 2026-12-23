---
title: "ts-plugin-types-fixture-accessors"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11766
claim: "2026-12-23T16:01:39Z"
assignee: "lower-trailties-test-missing-mark"
blocked-by: null
closed-reason: null
---

## Context

`trails build` types a test's fixture accessor (`this.bukkits_product_lines("one")`) by composing
`createFixtureSetsPlugin` with the models plugin (`withFixtureSets`,
`packages/activerecord-cli/lib/tsc-wrapper/ar-program.ts:108`), fed by `loadFixtureFiles`
(`packages/activerecord-cli/lib/tsc-wrapper/cli.ts:111`). The editor's models plugin
(`packages/activerecord-cli/lib/ts-plugin.ts` `appModelsPlugin`) composes no fixture plugin, so the
editor reports `Property 'bukkits_product_lines' does not exist on type 'ProductLinesControllerTest'`
on a generated scaffold test that `bin/trails build` accepts. This holds for applications as well as
engines. Rails defines the accessor in `setup_fixture_accessors`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/test_fixtures.rb`).

## Acceptance criteria

- The ts-plugin types fixture accessors from `test/fixtures`, as `trails build` does.
- A test drives the ts-plugin on a scaffold test that reads a fixture accessor and gets no diagnostic.
