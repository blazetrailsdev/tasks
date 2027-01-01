---
title: "tse-class-after-a-function-with-a-generic-return-type-does-not-parse"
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

Found while writing the fixtures of `tse-scoped-function-wrapper-breaks-an-assignment-in-an-authors-finally`. `main` has it before that PR.

In a template with a block in a synchronous function, a class after a function declaration whose return type has type arguments does not parse:

`<% const g = () => { times(1, (i) => { %><%= later(i) %><% }) }; async function a(): Promise<string> { done() }`
`class K { async m() { done() } } %>`

The built view reports "Unexpected token. A constructor, method, accessor, or property was expected." The same two declarations compile when the function has no declared return type, and when the class comes first.

`functionHead` in `packages/tse-compiler/lib/emit-js.ts:1135-1153` walks back from the class's `{` over the function's body to the `:` of the return type, and `isWholeType` accepts `Promise<string> {...} class K` as one type. So `opensFunction` takes the class body for the function's body, and the scoped function's declarations are inserted into the class.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`, `add_code`).

## Acceptance criteria

- The two declarations above compile and render, in either order, with a test in `packages/tse-compiler/test/emit-js.trails.test.ts`.
- A declared type that holds an object type (`(): { a: number } {`) is still read as a type.
