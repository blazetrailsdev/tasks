---
title: "Extend the CI filter/gate drift guard past unit-tests to every gated job"
status: ready
updated: 2026-07-27
rfc: "0332-parity"
packages: [scripts]
cluster: null
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A vitest path filter in a gated CI job is dead when the job's gate does not match the tree the filter names: the suite is skipped exactly when it changed. `scripts/ci-suite-coverage.test.ts` now guards most of this:

- `:922` checks every **package** filter in every job against that job's gate, with a regression proof.
- `:1165` checks every filter of `unit-tests` and `repo-checks`, packages or not.
- "runs %s from an activerecord-gated job" checks three named suites.

A filter that names a non-package tree in any other gated job is still unchecked. Examples in `.github/workflows/ci.yml` are `scripts/schema-compare` and `scripts/deps/coupled-trix-pin.test.ts` in the comparison job, `scripts/generate-tzinfo-data.test.ts`, and the website job's `scripts/`.

## Acceptance criteria

- Every non-package vitest filter in a gated job is checked against that job's gate, or is listed with a reason.
- Taking a tree out of one gate's pattern fails the test, and the failure names the job and the filter.
- Any real hole it finds is fixed, or has a story.
