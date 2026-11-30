---
title: "trails-tsc openapi: hoist nested model shapes into components.schemas"
status: done
updated: 2026-11-30
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10949
claim: "2026-11-30T18:57:23Z"
assignee: "openapi-components-keyed-on-real-serialized"
blocked-by: null
closed-reason: null
---

## Context

trails#10931 hoists a json body into `components.schemas` only at the top level (or one array level): `componentFor` in `packages/trails-tsc/lib/plugins/openapi.ts` runs on the render's `json` type alone. A model nested in a body, such as an `include:` association (`Serialized<Post, { include: ["author"] }>`'s `author`) or `{ posts: Post[] }`, is still expanded inline by `ts-json-schema-generator` (`expose: "none"`), so the same `Author` shape repeats under every operation. RFC 0261 § Design 4 step 3 says "named model shapes become `components.schemas` refs".

## Acceptance criteria

- [ ] A named program model at any depth of a body schema becomes a `$ref` into `components.schemas`, keyed by the same `body()` / `componentFor` naming (model name, plus an options hash for an alias instantiation), and shared across operations.
- [ ] Lib and `node_modules` types stay inline (the `isModel` rule).
- [ ] `openapi-schema.test.ts` pins a nested `author` and a `{ posts: Post[] }` envelope.
