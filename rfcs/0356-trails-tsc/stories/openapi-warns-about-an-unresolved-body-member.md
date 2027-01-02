---
title: "openapi-warns-about-an-unresolved-body-member"
status: draft
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc openapi` documents a body member whose type does not resolve as
`{}` and gives no warning. The warning at
`packages/trails-tsc/lib/plugins/openapi.ts:430` ("json body is untyped") only
fires when the whole body prints as `any` / `unknown`.

It is easy to reach with Temporal. The program declares each `Temporal` type as
a `string` (`TEMPORAL_LIB`, same file, #12206) because TypeScript 5.9 has no
lib for it, so members of a Temporal value and the `Temporal` value namespace
do not resolve. In
`render({ json: { b: post.publishedAt!.toJSON(), d: post.publishedAt!.epochMilliseconds, e: Temporal.Now.instant() } })`
all three members are `{}`.

There is no Rails counterpart: the generator is trails' own.

## Acceptance criteria

- `toJSON()` on a Temporal value, a numeric reader such as `epochMilliseconds`,
  and `Temporal.Now.instant()` in a `json:` body are documented with their JSON
  types.
- A body member whose type does not resolve gives a warning that names the
  member, for any type and not only Temporal.
- A Temporal column is still documented as a string
  (`packages/trails-tsc/test/plugins/openapi-record.test.ts`).
