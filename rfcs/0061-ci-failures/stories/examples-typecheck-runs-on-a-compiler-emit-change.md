---
title: "A PR that changes what trails-tsc emits typechecks the examples"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

trails#12093 type-checks the examples on a PR when a package's published declarations change. A change to what the compilers emit or virtualize for an app's own files changes no declaration, so only the nightly sees it. This is the gap that let trails#12033 merge, through another door.

- Eight examples type-check through `trails-tsc` or `trails build` (`examples/*/package.json`, the `typecheck` script).
- `scripts/ci/plan.mjs:70` `TRAILS_TSC_RE` and `:71` `TSE_COMPILER_RE` name the compiler packages. They set `trails_tsc_affected` and `tse_compiler_affected` (`:355`), which the `examples` step gate does not read.
- `packages/activerecord-cli/lib/type-virtualization/` is the virtualizer `trails-tsc` runs. It is outside both patterns.
- `docs/parity-gates.md`, "Example apps typecheck", states the gap.

The step takes 44 to 93 s in CI.

## Acceptance criteria

- A PR that changes the source of `trails-tsc`, `tsc-core`, `tse-compiler` or activerecord-cli's `type-virtualization` runs `Examples type check`, or the operator rules that the nightly is enough and this story is closed with that ruling.
- A PR that changes only those packages' tests does not run it for that reason.
- `scripts/ci/plan.test.mjs` covers both, and the `docs/parity-gates.md` paragraph is updated.
