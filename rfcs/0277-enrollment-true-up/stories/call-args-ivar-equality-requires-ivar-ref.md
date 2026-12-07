---
title: "Call-args ivar-underscore equality applies only to Ruby ivar refs"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11230
claim: "2026-12-07T15:01:13Z"
assignee: "call-args-ivar-equality-requires-ivar-ref"
blocked-by: null
closed-reason: null
---

## Context

trails#11208 made `refKeysEqual` (`packages/parity/lib/api-compare/call-args.ts`) read the
`ivar-underscore` class as equal via `isEquivalentSpelling`
(`packages/parity/lib/api-compare/naming-taxonomy.ts`). `normalizeRef` strips the Ruby `@`
sigil, so a Rails _method_ call `options` (not `@options`) ported as `this._options` is now
read as equal too. That port is debt under CLAUDE.md § "A `?` or `_` in a name" 2(e). About
190 receipts were deleted on that basis, including `options`, `request`, `config`, `params`
and `base` ones.

The same equality is receiver-blind for `NO_JS_EQUIVALENT` entries that CLAUDE.md's native
tables only allow on an Array or plain object: `flatten→flat`, `dup→slice`,
`find_all→filter` and `merge!→assign`.

## Acceptance criteria

- The Ruby extractor records whether a `ref:` is an ivar, and `ivar-underscore` equality
  applies only to ivar refs.
- Each `_`-spelled TS read of a Rails method call surfaced by that change is converged to the
  Rails accessor (`options`, not `_options`). None is re-receipted.
- A unit test asserts a non-ivar `foo`→`_foo` is not equal.
