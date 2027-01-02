---
title: "A rejected OpenAPI body does not take a published component's name"
status: draft
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`openapiDocument` in `packages/trails-tsc/lib/plugins/openapi.ts` picks a component's name in `component()` while bodies are still being collected: the first type to ask gets the plain name, and each later type of that name gets `<Name>_<fnv hash>`. Whether a body is rejected (`unnamed` / `recursive` in the `pending` loop) is only known later, and components only a rejected body used are then left out of `components.schemas` (`reached`).

So a rejected body can hold the plain name. With one rejected `Box<...>` body in an app, the two published `Box` instances are both named `Box_<hash>` and no plain `Box` is published. Fixing or adding an untyped action elsewhere then renames published schemas, which changes the generated client. Found in the review of trails#12208 (finding 3 of its seventh review). This is TypeScript tooling with no Rails counterpart.

## Acceptance criteria

- A component only a rejected body uses does not take a name from a published one: with one rejected and one accepted instance of `Box<T>`, the accepted one is published as `Box`.
- Names of published components do not change when a rejected action is added or removed.
- `openapi.test.ts` covers both, and no `$ref` in the document is left dangling.
