---
title: "actionpack: require(...).permit(...) returns params typed by the permitted keys"
status: in-progress
updated: 2026-11-29
rfc: "0261-typed-json-openapi"
cluster: typed-serialization
packages: [actionpack]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#10890
claim: "2026-11-29T02:43:39Z"
assignee: "actioncontroller-reaches-100"
blocked-by: null
---

## Context

RFC § Design 5. Strong params return `Parameters` with untyped values. A literal
`permit("title", "body")` should yield a type keyed by those names, so it can
become the action's `requestBody`.

## Acceptance criteria

- [ ] `params.require("post").permit("title")` exposes `title` and rejects `body` at the type level.
- [ ] Nested `permit({ tags: [] })` types `tags` as an array.
- [ ] Runtime is unchanged.
