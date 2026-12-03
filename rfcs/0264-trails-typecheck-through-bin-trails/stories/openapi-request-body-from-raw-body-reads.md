---
title: "trails-tsc openapi: raw request body reads produce a requestBody"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11032
claim: "2026-12-03T04:26:44Z"
assignee: "barrel-migration-tail"
blocked-by: null
closed-reason: null
---

## Context

An action that reads the body directly, such as `this.request.body`,
`this.request.rawPost` or `JSON.parse(await this.request.body.read())`, gets no
`requestBody` from `packages/trails-tsc/lib/plugins/openapi.ts`, because only `permit` is inspected. Webhook receivers
are the common case.

## Acceptance criteria

- A raw body read emits a `requestBody` whose content type is the one the
  action parses (`application/json` for a JSON parse, else
  `application/octet-stream`), typed from the parsed value's checker type when
  it is shaped, else untyped with a warning.
- A fixture webhook action is covered.
