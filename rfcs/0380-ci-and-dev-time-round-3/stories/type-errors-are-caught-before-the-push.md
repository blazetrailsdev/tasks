---
title: "A type error is caught before the push, and stops the CI run"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11418
claim: "2026-12-14T01:13:21Z"
assignee: "changed-code-runs-the-tests-of-its-dependents"
blocked-by: null
closed-reason: null
---

## Context

The trace on trails#11411 gave each of 120 randomly sampled failed CI runs (of the 476 failed PR runs from Nov 29 to Dec 12) one root cause from its logs. In 9 of them, one type error failed every job that builds, up to 29 lanes. In 8 of the 9 the file with the error was in the branch's own diff. `pnpm exec tsc --build` catches all of them: about 10s from a clean tree and 1-5s on a built one.

Each lane builds for itself, so the first error does not stop the others. Preflight cancels the run when it fails (`.github/workflows/ci.yml`, "Cancel the rest of the run"); Build & Type Check does not.

Runs: 46234738971 46818622820 46966342672 47361709749 47480370168 47747273377 48708442837 48796178820 48843845285

## Acceptance criteria

- [ ] A push whose tree does not pass `tsc --build` is stopped locally, or the choice not to is written down with its cost.
- [ ] A PR run whose workspace build fails in Build & Type Check cancels the rest of the run, as Preflight does, and the `CI` check still ends red.
