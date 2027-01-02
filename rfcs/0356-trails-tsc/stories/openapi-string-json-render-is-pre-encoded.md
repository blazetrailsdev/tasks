---
title: "OpenAPI documents a pre-encoded string passed to render json as type string"
status: in-progress
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12208
claim: "2027-01-02T03:31:19Z"
assignee: "openapi-string-json-render-is-pre-encoded"
blocked-by: null
closed-reason: null
---

## Context

Found from trailmap#308. A controller helper sent text that was already JSON with `this.render({ json: body })`, `body: string`. `render json:` sends a string verbatim, as Rails does (`_render_with_renderer_json` calls `to_json` only `unless json.kind_of?(String)`), so the response is whatever the text encodes.

`packages/trails-tsc/lib/plugins/openapi.ts:1875` takes the type of the `json:` value whatever it is, and follows helpers, so three actions that also render a typed object were documented as `oneOf: [{ type: "string" }, {...}]`. No client ever receives a JSON string there.

trailmap avoids it by sending the text as `render({ body, contentType: "application/json" })` (`ApiController#_renderKept`, `app/controllers/api-controller.ts`).

Expected shape: a `string`-typed `json:` value adds no schema beside a typed render of the same status, and alone gives an untyped body with the generator's existing "json body is untyped" warning.

## Acceptance criteria

- [ ] An action with a typed render and a helper rendering a `string` as `json:` documents only the typed body.
- [ ] An action whose only render is a `string` as `json:` is untyped with a warning, not `type: string`.
- [ ] Both cases are in `openapi.test.ts`.
