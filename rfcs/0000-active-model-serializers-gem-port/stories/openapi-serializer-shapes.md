---
title: "trails openapi: the response a serializer writes"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: openapi
packages: ["trails-tsc", "active-model-serializers"]
deps: ["openapi-knows-serializers"]
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Writes the real schema for the `attributes` adapter, the default one.

The tool already does this for jbuilder: `jbuilderShape` (`openapi.ts:596`) walks a template's syntax
tree and builds a `Shape`, whose leaves are types. This story walks the `static` block of a serializer
the same way. `Shape` needs three additions: a member that may be absent, one that may be `null`, and
a reference to a component.

| In the serializer                 | In the schema                                                  |
| --------------------------------- | -------------------------------------------------------------- |
| `attributes("author_name")`       | the type of `authorName` on the serializer, else the model     |
| `attribute("x", { key: "y" })`    | `y`                                                            |
| `attribute("x", {}, (s) => …)`    | the function's return type                                     |
| `if:` or `unless:`                | not in `required`                                              |
| `belongsTo`, `hasOne`             | the other serializer's schema, or `null` if the type allows it |
| `hasMany`                         | an array of it                                                 |
| an association of a union type    | `oneOf`                                                        |
| `polymorphic: true`               | the `{ type, [type]: … }` wrapper                              |
| an association with no serializer | the model's own JSON                                           |

- **Convert each type to its JSON form with the compiler first.** `ts-json-schema-generator` cannot
  work out `JsonValue<…>` (`packages/activemodel/lib/serialization.ts:419`). In a prototype it gave
  an object for a `Temporal.Instant`, `number` for a `bigint` and nothing for the async
  `authorName()`. When the compiler resolved the type and the result was printed, all three were
  `string`, and every other member was right.
- jbuilder leaves go to the same converter with no such step, and a raw `Temporal.Instant` comes out
  as an object with `epochMilliseconds`. Check jbuilder, and share the fix if it is wrong.
- A subclass starts with its parent's members and can replace one by key.
- `include` decides how deep to go. The default, `*`, is one level. `**` can be circular, so nested
  serializers become components.
- `fields`, `include` and `keyTransform` on the render are applied when literal. `fields` taken from
  the request makes every attribute optional.
- A component is named after its serializer, with a hash when options change its shape, as
  `componentFor` does for models.
- `render({ json: { posts: await new SerializableResource(posts).serializableHash() } })` works too.

## Acceptance criteria

- [ ] A test for each row of the table, and for inheritance, `include`, `fields` and each key transform.
- [ ] A date is a `string`, a `bigint` a `string`, and an async method has the type it resolves to.
- [ ] **The schema matches the real response.** Each fixture action is also rendered, its body passes `OpenapiDriftCheck` with `action: "raise"`, and it has no key the schema lacks. The drift check alone does not see extra keys.
- [ ] A name that is on neither the serializer nor the model gives a property that accepts anything, and a warning with the file and line. The rest of the response keeps its types.
- [ ] When the list of names itself cannot be read, such as `attributes(...names)` from a function call or an overridden `attributes` method, the response is untyped, with a warning.
- [ ] The document passes the OpenAPI 3.1 validator, and `--client` output for it type-checks.
