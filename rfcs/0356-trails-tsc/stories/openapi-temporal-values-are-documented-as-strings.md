---
title: "openapi-temporal-values-are-documented-as-strings"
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

`trails openapi` documents a `Temporal` value in a jbuilder template as an object, but jbuilder writes a string.
It gives no warning. Found with a throwaway fixture app run through `openapiDocument` at trails `5dce2b9f6b`:

```ts
json.instant(this.instant); // Temporal.Instant
json.extractBang(this.record, "id", "createdAt"); // createdAt: Temporal.Instant
```

The schema of `instant`, and the same for `createdAt`:

```json
{
  "type": "object",
  "properties": {
    "__@toStringTag@52689": { "type": "string", "const": "Temporal.Instant" },
    "epochMilliseconds": { "type": "number" },
    "epochNanoseconds": { "type": "number" }
  },
  "required": ["epochMilliseconds", "epochNanoseconds", "__@toStringTag@52689"]
}
```

`Jbuilder.encode` of the same value writes `{"value":"2027-01-01T00:00:00.000Z"}`, and of a `Temporal.PlainDate`
`{"value":"2027-01-01"}`. A nullable `Temporal.Instant` has the same fault inside its `anyOf`. So a client
generated from the document gets a wrong type for every timestamp, and a `__@toStringTag@<n>` key whose number
changes as the program changes.

The cause is in `packages/trails-tsc/lib/plugins/openapi.ts`. `jbuilderShape` (line 596) returns leaves holding the
member's declared type, and `print` (line 132) hands that type to `ts-json-schema-generator` as written. Nothing
maps it to the type of its JSON. An inline hash goes through `print` too and is wrong in the same way:
`render({ json: { at: this.instant } })`.

`JsonValue` in `packages/activemodel/lib/serialization.ts:419` already maps a type to the type of its JSON, through
`asJson` and `toJSON`. Two things to know before using it:

- `ts-json-schema-generator` could not evaluate `JsonValue<...>` by itself in an earlier prototype. Having the
  checker resolve the type first, and printing the result, worked.
- It maps `bigint` to `string`, but jbuilder writes `10n` as `10`, and the schema's `number` is right today. Keep it.

In Rails, a jbuilder value is encoded with `as_json`, which makes a time or a date a string.

## Acceptance criteria

- A `Temporal.Instant`, a `Temporal.PlainDate` and the other `Temporal` types a column reader returns are
  documented as `string` in a jbuilder response: as a plain member, through `extractBang`, in an array, inside a hash,
  and when nullable.
- The same values in an inline `render({ json: { ... } })` hash are documented as `string`.
- A `bigint` jbuilder member is still documented as `number`.
- No schema has a `__@toStringTag@` key.
- A test in `packages/trails-tsc/test/plugins/openapi-formats.test.ts` covers each case and fails without the fix. For
  the jbuilder cases it also renders the template and checks the type of each value in the real body.
