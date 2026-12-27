---
title: "Per-test unportedFiles rows apply to every package"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11918
claim: "2026-12-27T02:38:34Z"
assignee: "mark-readers-accept-a-row-of-the-wrong-shape"
blocked-by: null
closed-reason: null
---

## Context

A `unportedFiles` row that lists `tests` cannot name a package: the type sets `package?: never`
(`packages/parity/lib/unported-files/types.ts:53-60`). `isTestCaseUnported`
(`packages/parity/lib/unported-files/index.ts:72`) then matches by substring of the test path, test name and
optional `className`, with no package argument. So a row in one package's `parity.config.ts` can also drop a test
of the same name from another package's population, and nothing reports it.

`packages/state-machines-diagram/parity.config.ts` (trails#11899) excludes 17 tests of the diagram gem's
`base_test.rb` by name. The path is relative to the unit's test directory, so it is the bare `base_test.rb`, a file
name that other vendored gems also have. The row uses `className: "BaseTest"` to narrow it. No other package's count
changed there, but only a before-and-after comparison of `parity:test` showed that. The whole-file rows already take
`package`.

## Acceptance criteria

- [ ] A per-test `unportedFiles` row applies only to the units of the package whose `parity.config.ts` holds it, or to the unit its `package` names.
- [ ] `isTestCaseUnported` and each of its callers in `packages/parity/lib/test-compare/compare.ts` pass the unit.
- [ ] A test shows that a row in one package does not drop a test with the same file, class and name in another.
- [ ] No package's `parity:test` counts change, or each change is a test that another package's row had hidden.
