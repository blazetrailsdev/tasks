---
title: "The OpenAPI recursion warning names a class's asJson return type"
status: draft
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A body that nests itself without a name is rejected in `openapiDocument` (`packages/trails-tsc/lib/plugins/openapi.ts`, the `recursive` branch of the `pending` loop) with "json body type cannot be named (X): it nests itself; declare it as an interface".

That advice is wrong when X is a class whose anonymous `asJson` return type is what recurses. `class SelfJson { asJson(): { kids: SelfJson[]; n: number } }` warns "declare it as an interface", but `SelfJson` is already a named class. Naming the return type (`asJson(): SelfTree`, with `interface SelfTree`) works and gives a component. Found in the review of trails#12208 (finding 4 of its seventh review). This is TypeScript tooling with no Rails counterpart.

## Acceptance criteria

- For a class whose `asJson` return type recurses, the warning says to declare the return type of `SelfJson#asJson` as an interface.
- A recursive alias (`type Tree = { kids: Tree[] }`) keeps the current advice.
- `openapi.test.ts` covers the class case, and that naming the return type gives a component.
