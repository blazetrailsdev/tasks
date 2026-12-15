---
title: "tests-without-assertions-reads-a-recorded-source-location"
status: draft
updated: 2026-12-15
rfc: "0299-activesupport"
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

Rails' `TestsWithoutAssertions#after_teardown`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/testing/tests_without_assertions.rb:9-14`)
reads `method(name).source_location` and prints
the missing-assertions warning with `File.expand_path(file)` and `line` unconditionally:
every Ruby test method has a source location.

`packages/activesupport/lib/testing/tests-without-assertions.ts` reads
`rbObjMethod(this, this.name).sourceLocation()`, which answers `null` unless the function was
registered with ruby-compat's `iseqLocationSetup` (`packages/ruby-compat/lib/method.ts`). So the
port guards the expansion with `file && File.expandPath(file)`, an arm Rails does not have, and a
test registered through `it` prints `undefined:undefined`.

Converged shape: the test DSL records each test body's file and line when it defines the
`test_*` method (the `it` / `test` path in `packages/activesupport/lib/testing/autorun.ts`, using
`iseqLocationSetup` as `delegation.ts` does), so `sourceLocation()` always answers, and the body
is Rails' line exactly, `File.expandPath(file)` with no guard.

Found in trails#11446.

## Acceptance criteria

- [ ] A test defined through the trails test DSL answers a source location for its method.
- [ ] `afterTeardown` drops the `file &&` guard and matches `tests_without_assertions.rb:9-14`.
- [ ] A test with no assertions warns with its real file and line.
