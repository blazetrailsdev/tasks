---
title: "engine-host-only-helpers-skip-merged-interface-names"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12027
claim: "2026-12-29T14:45:40Z"
assignee: "editor-plugin-reports-a-promise-as-a-view-condition"
blocked-by: null
closed-reason: null
---

## Context

`withHostOnlyNames` (`packages/trails-tsc/lib/build-views.ts:1664`, trails#12011) types a host-only route helper as `never` on an isolated engine's controllers and mailers. It skips a name the class declares itself, but it collects those names only from the class declaration's own members. It misses a name that comes from an interface merged with the class:

- `export interface XController { rootPath(): string }`: the generated `rootPath: never` gives TS2300, "Duplicate identifier 'rootPath'" (probed in review).
- `export interface XController extends Included<typeof SomeConcern> {}`, the repo's idiom for `include`: a valid call to the concern's `rootPath` should fail as `never` (from reading, not run).

In Rails a method from the class or an included concern is simply callable. An isolated engine's classes include only the engine's own route helpers (`actionpack/lib/abstract_controller/railties/routes_helpers.rb:15-19`), and nothing removes a method of the same name.

## Converged shape

A name is host-only for a class only if neither the class nor anything merged into it answers it. The direct form is readable from the same-file interface's members. The `extends` form needs the type checker to list the interface's properties.

## Acceptance criteria

- An engine controller with `rootPath` on a same-file merged interface builds, and calling it type-checks.
- An engine controller that gets `rootPath` through `Included<typeof Concern>` builds, and calling it type-checks.
- A host-only helper that the class does not answer is still a type error.
