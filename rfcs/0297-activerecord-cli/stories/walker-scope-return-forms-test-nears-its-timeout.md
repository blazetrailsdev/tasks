---
title: "The walker's scope return-form test runs close to its 30 second timeout"
status: draft
updated: 2027-01-01
rfc: "0297-activerecord-cli"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`types a scope by the value each return form gives` (`packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts:1774`) checks a long list of return forms, and generated class chains of many levels, in one `test`. The `other` Vitest project gives a test 30 seconds (`vitest.config.ts:1415`).

While working on trails#12175, on a loaded machine (load average 40 to 50), it took 23 s, 25 s and 39 s when run alone. It timed out at 30 s in a run of the whole file, where the other 703 tests passed. The 25 s run used the walker code from before the last change, so the time is the test's own. It can time out on a busy CI runner with nothing wrong in the code.

The whole file took about 15 minutes in that run.

## Acceptance criteria

- Find what the time goes to (program creation, or the walker on the generated chains) and record the measurement in the PR. If the walker is slow on a chain, fix the walker.
- The cases are split into several tests, or share one program, so that no test in the file takes more than about 10 s on an idle machine.
- No case is dropped, and `testTimeout` is not raised.
