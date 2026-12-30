---
title: "A fixture app holds the idioms app-parity misread, and its scaffold type-checks"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: app-tooling
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

Each defect in this RFC has a small invented reproduction, but nothing in the repository
holds them together, and no test runs `tsc` over what `scaffold` writes. The generated
files therefore parse and score, and may not compile.

A generator is also needed for speed: the time readiness and `plan` take grows faster than
the app, and no fixture in `packages/app-parity/test/fixtures` is large enough to show it.

## Acceptance criteria

- [ ] A fixture app has an engine, `db/structure.sql`, Pundit policies with nested `Scope`
      classes, an error class that overrides `message`, a serializer with no methods, a
      `.rake` file, and Sorbet: signatures, `T.must`, a `T::Struct` with a `const`, a
      `prop` and a default, and a `T::Enum`.
- [ ] A test runs `scaffold` on it and type-checks the result. Known errors are listed one
      by one in the test, each with the story that removes it, and a listed error that no
      longer occurs fails the test.
- [ ] A script generates an app with a given number of models, controllers and methods, so
      that a performance story can measure two sizes. It is not part of CI.
- [ ] The fixture is invented: nothing in it is copied from an existing app.
