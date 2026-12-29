---
title: "Await a block helper called inside a larger expression"
status: draft
updated: 2026-12-29
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

In an async render, `emitSteps` (`packages/tse-compiler/lib/emit-js.ts`) makes a template block async and awaits its
helper only where the call is a whole statement of a `<% %>` tag (`isLoneCallWithBlock`) or the expression of a `<%= %>`
tag. Where the call is part of a larger expression, the block stays synchronous, so an async value inside it renders
as `[object Promise]`:

- `<% const h = times(2, (i) => { %><%= later(i) %><% }) %>`
- `<% yes && times(2, (i) => { %><%= later(i) %><% }) %>`
- `<% view.times(2, (i) => { %><%= later(i) %><% }) %>` (a call on a receiver; `isLoneCallWithBlock` takes bare names
  only, because making the block of an Array method such as `xs.some(...)` async changes its answer)
- `<% f({ a: () => { %><%= later(1) %><% } }) %>`

ERB renders all of them, because erubi emits the code as written
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:67-70`). A block call inside a
statement block, `<% if (yes) { times(2, (i) => { %>`, works since trails#11999. Raised in its review (finding 24).

## Acceptance criteria

- Each shape above renders its awaited values, or the compiler raises a `TseSyntaxError` that names the tag and says to
  write the call as its own statement.
- An Array predicate's block (`xs.some((x) => { %>…`) keeps its synchronous answer.
- `packages/tse-compiler/test/emit-js.trails.test.ts` covers each shape.
