---
title: "render json: awaits toJSON before it builds the response"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: prerequisites
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The `json` renderer (`packages/actionpack/lib/action-controller/metal/renderers.ts`) calls
`json.toJSON(options)` and uses the result as a string. With no `callback` a promise works,
because the caller awaits the body. With `callback`, `String(json)` writes
`/**/cb([object Promise])` (measured at trails `5dce2b9f6b`).

A serializable resource answers a promise from `toJSON` (RFC § 3). Check the promise inline with
`instanceof Promise`, by docs/porting/promises.md.

## Acceptance criteria

- [ ] `render({ json, callback: "cb" })` with an async `toJSON` answers the JSON, and the content type is the same as for a sync value.
- [ ] A rejected `toJSON` reaches the controller's `rescueFrom`.
- [ ] A synchronous value still renders with no added promise.
