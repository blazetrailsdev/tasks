---
title: "Type tests for pundit, kaminari and jwt"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: package-type-tests
packages: ["pundit", "kaminari", "jwt"]
deps: ["package-type-tests-read-the-built-declarations"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12030
claim: "2026-12-29T17:36:02Z"
assignee: "type-tests-for-pundit-kaminari-and-jwt"
blocked-by: null
closed-reason: null
---

## Context

The pilot for the RFC: three gems that apps call directly, and three kinds of typing.

- `pundit`: `Pundit.policyScope(user, scope)` and `policyScopeBang` return `unknown`, and `Pundit.policy` returns `object | null`. The controller methods in `packages/pundit/lib/authorization.ts` carry the scope's type.
- `kaminari`: `page` keeps the model's type (`packages/kaminari/lib/activerecord/active-record-model-extension.ts`), but `per(num: unknown)` accepts any value.
- `jwt`: `encode(payload: unknown, key: unknown, …)` and `decode(jwt: unknown, …)`. A payload can be anything; a token cannot.

## Acceptance criteria

- Each package has a `dx-tests/*.test-d.ts` for three to five calls from its gem's README. Each call has a result assertion, and each package has at least one rejected call that Ruby rejects as well.
- A type the tests show to be loose is fixed in the same PR, from what the vendored Ruby accepts and returns. A type left at `unknown` is one Ruby does not know.
- No method is added or renamed, and no run-time behavior changes.
- The three packages are removed from `parity/type-tests-pending.json` if it exists.
- The PR body gives the cost per package: calls tested, faults found, lines changed. The RFC's waves are written from it.
