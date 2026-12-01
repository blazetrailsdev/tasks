---
title: "openapi generator exhausts the heap on a real record's asJson"
status: ready
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc", "website"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while adding the OpenAPI section to the home page (trails#10982). An
action that renders a real record's `asJson({ only })` makes `openapiDocument`
(`packages/trails-tsc/lib/plugins/openapi.ts:72`) run until the heap is
exhausted. It was reproduced on trails `54fb1ce046` plus the PR branch:

- App: `examples/homepage`, with
  `examples/homepage/app/controllers/feeds-controller.ts`
  (`json: posts.map((post) => post.asJson({ only: ["title"] }))`) and the
  `resource("feed")` route in `examples/homepage/config/routes.ts`.
- Driver: the shape `packages/trails-tsc/test/plugins/openapi-fixture.ts:50-57`
  uses. Draw the example's routes on a bare `RouteSet`, format them with
  `OpenapiFormatter`, build the program with `createVirtualizedProgram` and
  `modelsPlugins(cwd)`, and call `openapiDocument(program, routes, undefined, plugins)`.
  `buildOpenapi` was not used, because the example has no `config/application.ts`
  and is not bootable.
- Result: `FATAL ERROR: Ineffective mark-compacts near heap limit` after about
  50s at the default 4 GB heap, and after about 180s at
  `--max-old-space-size=14000`. The program is built before the failure, so the
  time is spent inside `openapiDocument`.
- The same failure with a single record (`post.asJson({ only: ["id", "title"] })`),
  with the plain `User` model (`user.asJson({ only: ["id"] })`), and with a
  `db/schema.ts` present.
- Routes whose actions render no JSON generate fine, and so does a literal
  body: `render({ json: { id: 1, title: "x" } })` yields
  `show(): Promise<{ status: 200; body: { "id": number; "title": string } }>`.

The generator's own fixtures (`packages/trails-tsc/test/plugins/fixtures/openapi/app/`)
use stub models and import `SerializedJson` directly. No test renders the
`asJson` of a class that extends `ActiveRecord::Base`, so the suite cannot see
this. Which step grows without bound (printing the `SerializedJson` type,
`nestedModels`, or the `ts-json-schema-generator` pass) is not yet known.

## Acceptance criteria

- [ ] The failure is reproduced through `buildOpenapi` on a bootable app whose
      action renders a real record's `asJson({ only })`, or shown to be specific
      to the driver above, in which case this story closes `FALSIFIED:`.
- [ ] The step that grows without bound is identified and fixed, so the
      `examples/homepage` feed action generates a document and a client.
- [ ] A test under `packages/trails-tsc/test/plugins/` generates from a model
      that extends `ActiveRecord::Base` and fails on the unfixed generator.
- [ ] `examples/homepage` commits the generated `app/javascript/api.generated.ts`
      and a `feed.ts` that calls it, and the home page reads its client pane
      from that file in place of the inline `OPENAPI_CLIENT` string in
      `packages/website/src/routes/+page.server.ts`.
