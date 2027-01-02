---
title: "The strict locals render test type-checks the framework from source and nearly times out"
status: in-progress
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12208
claim: "2027-01-02T03:31:22Z"
assignee: "strict-locals-render-test-type-checks-the-framework-source"
blocked-by: null
closed-reason: null
---

## Context

`packages/trails-tsc/test/build-views.test.ts:1473`, "checks a template's render({ partial, locals }) against the partial's strict locals", is close to its 30 s limit. While working on trails#12023 it was the only test in the package to time out, in two of the full `packages/trails-tsc` runs made alongside other suites (30.5 s and 45.2 s), and it passed each time when run alone. Alone, that vitest run still took 32.5 s in total, 86% of it in tests.

The likely cost is its `ts.createProgram` (`:1498`): `paths` maps `@blazetrails/*` to each package's `lib/index.ts`, so TypeScript 5 checks the framework from source, and `getPreEmitDiagnostics(program)` reports on every file before the test filters to its own directory. Not profiled.

trails#10213 gave the file one shared timeout; this is about the cost of one test, not the limit. TS-only tooling; no Rails counterpart.

## Acceptance criteria

- The test's time is measured before and after, and it finishes well inside the limit on a loaded machine. First try asking for diagnostics of the scratch files only (`program.getSemanticDiagnostics(sourceFile)`), then resolving the packages to their built declarations.
- The timeout is not raised, the test name does not change, and both `'item'` errors are still asserted.
