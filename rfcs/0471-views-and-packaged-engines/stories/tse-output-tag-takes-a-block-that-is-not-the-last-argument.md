---
title: "tse-output-tag-takes-a-block-that-is-not-the-last-argument"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12096
claim: "2026-12-31T00:18:54Z"
assignee: "tse-block-call-on-an-inline-function-or-class-is-not-awaited"
blocked-by: null
closed-reason: null
---

## Context

A `<%= %>` tag closes at the first `<% } %>` or `<% }) %>` whose braces balance (`BLOCK_CLOSE_RE` in `emitSteps`,
`packages/tse-compiler/lib/emit-js.ts`), whatever brackets the tag's call still has open. So a block that is not the
call's last argument emits JS that does not parse:

- `<%= f({ a: () => { %>x<% } }) %>`
- `<%= f({ a: () => { %>x<% }, b: () => { %>y<% } }) %>`
- `<%= two(() => { %>x<% }, () => { %>y<% }) %>`

The same calls in a `<% %>` tag work since `tse-block-call-inside-an-expression-is-awaited`: `emitSteps` keeps a
stack of the brackets the statement has open, and closes the call where its own `)` stands.

ERB renders them, because erubi emits the code as written
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:42-59`).

## Acceptance criteria

- Each shape above renders its blocks in order and appends the helper's answer, with an async value inside a block.
- A `<%= %>` tag closes where its call's brackets close, in a synchronous compile and an async one.
- `packages/tse-compiler/test/emit-js.trails.test.ts` covers each shape.
