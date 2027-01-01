---
title: "The JSON encoder raises on a promise instead of writing it out"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: prerequisites
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

When an object's `asJson` answers a promise, `ActiveSupportJSON.encode` writes
`{"asJson":"asJson"}`, and `JSON.stringify` writes `{}`. Measured at trails `5dce2b9f6b`:

```ts
const o = { asJson: async () => ({ a: 1 }) };
ActiveSupportJSON.encode({ posts: o }); // {"posts":{"asJson":"asJson"}}
```

Every serializer in this RFC has an async `asJson` (RFC § 3), and apps nest them in a hash, as in
`render json: { posts: SerializableResource.new(posts) }`. A forgotten `await` would send that
text to a client with a 200.

The encoder is `packages/activesupport/lib/json/encoding.ts` (`jsonify`) and
`packages/activesupport/lib/core-ext/object/json.ts` (`asJson`). RFC 0261 § 1 describes a promise
as encoding to `{}`, so a test may assert it. Look for one first. If a test pins today's output on
purpose, say so in the pull request.

## Acceptance criteria

- [ ] Encoding a promise, or a value whose `asJson` answers one, raises an error that names the value's class and says to await it. This holds at the top level, in a hash and in an array.
- [ ] The dual sync and async hash of `ActiveModel::Serialization` (`packages/activemodel/CLAUDE.md`) still encodes as before.
- [ ] The type `JsonValue` in `packages/activemodel/lib/serialization.ts` agrees with the new behaviour.
