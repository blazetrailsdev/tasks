---
title: "Typed Inertia page props registry (trails extension)"
status: in-progress
updated: 2026-12-26
rfc: "0282-inertia-rails-port"
cluster: in-tooling
packages: ["inertia"]
deps: ["inertia-renderer", "inertia-install-generator"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11896
claim: "2026-12-26T18:40:19Z"
assignee: "inertia-controller"
blocked-by: null
closed-reason: null
---

## Context

RFC Design §6, `@trailsExtension`. **Blocked on Open question 1.** Add the `InertiaPages` declaration-merge registry, make `render({ inertia, props })` generic over it, and add wrapper types (`Deferred<T>`, `Optional<T>`, `Merge<T>`, …) and `PageProps<K>`. The install generator's `types/index.ts` re-exports `PageProps`. Apps without the registry keep `Record<string, unknown>` props.

## Acceptance criteria

- A type test shows `tsc` rejecting a missing or mistyped prop for a registered page.
- An app without the registry compiles unchanged.
