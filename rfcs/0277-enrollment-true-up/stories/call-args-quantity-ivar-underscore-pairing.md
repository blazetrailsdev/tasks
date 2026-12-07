---
title: "call-args quantity keys pair a Ruby ivar with its _ spelling"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11241
claim: "2026-12-07T19:31:04Z"
assignee: "call-args-no-js-equivalent-receiver-aware"
blocked-by: null
closed-reason: null
---

## Context

trails#11230 made `call-args.ts`'s `normalizeRef` keep a Ruby ivar's `@`, so `refKeysEqual` pairs `@foo` with `foo` or `this._foo`. `quantityOf` (`packages/parity/lib/api-compare/call-args.ts`, the `id:` factor arm) strips the `@`, so `sleep(@interval)` (Kernel#sleep) again matches `setTimeout(r, this.interval * 1000)`. But its keys are compared by a raw `join("*")`, so the faithful ivar spelling `this._interval * 1000` still reports a `shape` mismatch, `qty:1000*interval` vs `qty:1000*_interval` (the reviewer reproduced this on trails#11230; it predates that PR).

## Acceptance criteria

- A Ruby ivar factor in a quantity pairs with the TS `_name` spelling as `refKeysEqual` does, for example by keeping the `@` in the quantity key and comparing refs through `refKeysEqual`, and a non-ivar `name` still does not pair with `_name`.
- `packages/parity/test/api-compare/call-args.test.ts` covers `sleep(@interval)` against `setTimeout(r, this._interval * 1000)` (match) and `sleep(interval)` against the same TS (mismatch).
