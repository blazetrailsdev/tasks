---
title: "tse-yield-in-an-output-tag-of-an-authors-generator-does-not-parse"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12170
claim: "2027-01-01T16:22:08Z"
assignee: "tse-class-after-a-function-with-a-generic-return-type-does-not-parse"
blocked-by: null
closed-reason: null
---

## Context

Found while mapping the columns of an output tag for `tse-await-in-an-output-tag-maps-to-the-wrong-column`. `main` has it before that PR.

In a template with no block in a synchronous function, an output tag in an author's async generator that holds its own `yield` is emitted as code that does not parse:

`<% async function* f(n) { %><%= (yield 1) + n %><% } %>`

The tag becomes `_ob.append((_tseV = (((await yield) 1) + n), ...))`. `awaitedValue` in `packages/tse-compiler/lib/emit-js.ts` calls `awaitFlowReads(expr, "§=")`, whose `prior` does not hold the enclosing generator, so `FLOW_READ_RE` reads the generator's `yield` as the template's. A statement tag passes its real `prior`, and is right.

ERB keeps an output tag's code as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:42-63`, `add_expression`).

## Acceptance criteria

- The template above compiles in `compileJs` and in `virtualizeTse`, and the generator yields `1`.
- A bare `<%= yield %>` and `<%= yield(:name) %>` outside an author's generator still read the layout's content.
- The cases are in `packages/tse-compiler/test/emit-js.trails.test.ts`.
