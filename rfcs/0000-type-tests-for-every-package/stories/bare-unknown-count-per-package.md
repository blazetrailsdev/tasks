---
title: "A package's count of members typed bare unknown cannot rise"
status: draft
updated: 2026-12-28
rfc: "0000-type-tests-for-every-package"
cluster: gates
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`no-explicit-any` stops `any`, so an untyped result in a newer package is written `unknown`. On 2026-12-28 about 5,400 of 69,600 members in the shipped declarations returned or held bare `unknown` or `Promise<unknown>`. `Pundit.policyScope` (`packages/pundit/lib/pundit.ts`) is one that should not: `Authorization.policyScope` in the same package returns `ResolvedScope<T>`.

Many are correct, so this is a ratchet and not a target.

## Acceptance criteria

- A gate counts, per file of `packages/*/lib`, the exported functions and the public or protected members whose declared type is `unknown` or `Promise<unknown>`. It fails a file above its count at the base ref, as `packages/parity/lib/eslint-count.ts` does. No list is committed.
- A faithful port of a Ruby method that can return anything has a way through that does not mean inventing a type. The PR proposes the receipt and says why.
- A command prints the count per package, highest share first.
- Private members, parameters and type arguments such as `Record<string, unknown>` are not counted.
- `docs/parity-gates.md` says what to do when it fails: give the real type, or use the receipt.
