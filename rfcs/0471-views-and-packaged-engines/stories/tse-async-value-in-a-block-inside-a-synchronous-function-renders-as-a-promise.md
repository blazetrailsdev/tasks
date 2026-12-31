---
title: "TSE: an async value in a block inside a synchronous function renders as a promise"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12112
claim: "2026-12-31T11:29:45Z"
assignee: "tse-async-value-in-a-block-inside-a-synchronous-function-renders-as-a-promise"
blocked-by: null
closed-reason: null
---

## Context

Noticed in the reviews of trails#12102, and the same on main before it. In an async render, a block inside a synchronous function that
the template itself defines stays synchronous, so an async value in the block is appended as a promise and renders
`[object Promise]`, with no error. With `later` an async function:

- `<% const g = () => { times(1, (i) => { %><%= later(i) %><% }) }; g() %>z` compiles the inner tag to `_ob.append( later(i) )` and the
  call to `await g()`. It should render `0z`.

`packages/tse-compiler/lib/emit-js.ts` does this on purpose: `awaitsHere` in `stepsOf` is false while the innermost open function is
one that `opensFunction` calls `"sync"`, since an `await` there is a syntax error. The function's own calls are not made async either,
because a caller may read its return value. An `async` function in the same place works.

In ERB the same lambda just renders: a tag's code is emitted as written,
`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68` (`add_code` -> `super`), and Ruby's value is
never a promise. Related: `tse-block-call-on-an-inline-function-or-class-is-not-awaited`.

Converged shape: the block inside the function runs as the tracked async block that a block call in a larger expression already gets
(`awaitedBlock`, `OPEN_BLOCK` / `CLOSE_BLOCK`), and the statement that calls the function waits for it, with the function's return
value unchanged.

## Acceptance criteria

- The template above renders `0z`, with a test in `packages/tse-compiler/test/emit-js.trails.test.ts`.
- A synchronous function that returns a value still returns that value and not a promise, also when it holds such a block.
- An error in the block is raised by the render, and leaves no unhandled rejection.
