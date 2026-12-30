---
title: "A PR that changes a package's public types typechecks the examples"
status: in-progress
updated: 2026-12-30
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12093
claim: "2026-12-30T22:18:32Z"
assignee: "package-type-changes-typecheck-the-examples"
blocked-by: null
closed-reason: null
---

## Context

A package PR that breaks the examples' typecheck gets no signal before it merges. trails#12033 made nokogiri's `Node#content` and `#text` `string | null`. That broke `pnpm examples:typecheck` for `chat`, `electron-writebook` and `devise-gallery`. The PR was green, because its "Examples type check" step was skipped, and the push to `main` skipped it too. It was found by hand while fixing `red-c38e04eb` (trails#12036).

- `scripts/ci/plan.mjs:75` `EXAMPLES_RE` matches a PR's own example, guide and playground paths only; `:77` `EXAMPLES_DEPS_RE` adds `packages/`, and `:355` uses it only when `deps` is set (the nightly).
- `scripts/ci/plan.mjs:673` `examples(c)` is false on every push.

This is not an oversight: trails#11358 narrowed the lane to cut CI cost and left package dependencies to the nightly. Keep that saving. The gap is a change to a package's public types, which only the nightly sees.

Local timing of the three app typechecks run side by side, on a loaded 24-core machine: 116 s to 159 s for `electron-writebook` and `chat`.

## Acceptance criteria

- A PR that changes the public types of a package an example, guide or the playground depends on runs `pnpm examples:typecheck` before it merges, or the operator rules that the nightly is enough and this story is closed with that ruling.
- A package PR that leaves the public types alone still skips the step.
- `scripts/ci/plan.mjs`'s tests cover both cases, and a replay of trails#12033's diff selects the step.
- The added CI time per package PR is measured and stated in the PR body.
