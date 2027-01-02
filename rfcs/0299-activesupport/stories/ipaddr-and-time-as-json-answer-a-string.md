---
title: "ipaddr-and-time-as-json-answer-a-string"
status: draft
updated: 2027-01-02
rfc: "0299-activesupport"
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

`JsonValue` (`packages/activemodel/lib/serialization.ts:419`) has no arm for
`Time` (`@blazetrails/date`) or `IPAddr` (`@blazetrails/ruby-compat`), so it
walks both as plain objects: `JsonValue<Time>` is `{ year: number; mon: number; … }`
and `JsonValue<IPAddr>` is `{ family: number | null; prefix: number }`.
Since #12194 both are arms of `PrimaryKeyScalar`
(`packages/activerecord/lib/base.ts:283`), so they reach the `asJson` type of
every record whose `id` has no declared type, and the document
`trails-tsc openapi` writes for it.

Rails answers a String for both: `Time#as_json`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/object/json.rb:200`)
and `IPAddr#as_json` (`json.rb:244`).

At runtime `Time` is already a String, but
`packages/activesupport/lib/core-ext/object/json.ts` has no `IPAddr` arm in
`asJson`, so an `IPAddr` falls through to `Object.asJson` and its
`instanceValues`.

## Acceptance criteria

- `asJson(ipaddr)` ports `json.rb:244-253`: the address alone for a /32 IPv4 or
  /128 IPv6, `"#{self}/#{prefix}"` otherwise.
- `JsonValue<Time>` and `JsonValue<IPAddr>` are `string`, asserted in
  `packages/activemodel/test/serialization-types.trails.test.ts`.
