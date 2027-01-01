---
title: "trails openapi: the json adapter's root and meta"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: openapi
packages: ["trails-tsc", "active-model-serializers"]
deps: ["openapi-serializer-shapes"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The `json` adapter wraps the same shape in a root key: `{ post: … }`, or `{ posts: […] }` for a
collection. `root`, `meta` and `metaKey` on the render change it.

- The key is `root`, else the serializer's `type`, else the model's name with underscores. Key
  transforms apply to it.
- A `meta` value has a type at the call site, so it is written like any other member.

## Acceptance criteria

- [ ] Each of these is right, for one record and for a collection: the default key, `root`, `type`, a namespaced model, `meta` and `metaKey`.
- [ ] Each fixture's real response matches its schema, checked as in `openapi-serializer-shapes`.
