---
title: "Parameters#toHash returns a type you can index without a cast"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12011
claim: "2026-12-29T04:15:59Z"
assignee: "add-delivery-method-is-callable-on-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

`packages/actionpack/lib/action-controller/metal/strong-parameters.ts:525`:
`toHash(): Hash<string, unknown> | Record<string, unknown>`. The union cannot
be indexed by key, so `params.require("repository").permit("checkout_path").toHash().checkout_path`
fails TS2339 and needs a cast (trailmap#150,
`app/controllers/repo-settings-controller.ts`, `_checkoutParams`). Rails'
`to_h` answers a plain Hash you index directly.

## Acceptance criteria

- `toHash()` returns `Record<string, unknown>` (or an overload keyed by the
  permitted names), so `permit("x").toHash().x` typechecks without a cast.
- A type test in actionpack covers it.
