---
title: "Await a block helper called inside a larger expression"
status: in-progress
updated: 2026-12-30
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12073
claim: "2026-12-30T16:15:30Z"
assignee: "tse-block-call-inside-an-expression-is-awaited"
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

Two shapes are statements, and are missed for the same reason:

- `<% if (yes) atimes(2, (i) => { %><%= later(i) %><% }) %>` (an `if`, `case 1:` or `else` with no braces)
- `<% if (yes) { return atimes(2, (i) => { %><%= later(i) %><% }) } %>`

A related gap, the same before trails#11999: in `<%= raw(await times(1, () => { %><%= fail() %><% })) %>`, where `times`
is synchronous and drops its block's promise, a block that fails at once ends as an unhandled rejection instead of
reaching the render. The compiler cannot tell that from an async helper that rescued the error.

Two `<%= %>` block forms fail to compile with a bare `Unexpected token ')'` that names no tag, the same before
trails#11999 (finding 32 of its review):

- A comment after the opener: `<%= li(() => { /* c */ %>q<% }) %>`, and `// c` with a newline. `splitBlockExpr`
  (`packages/tse-compiler/lib/emit-js.ts:560`) returns the node unchanged, so it stays an `expr`; returning it as a
  `blockExpr` cut at the brace fixes it. The `<% %>` equivalents compile.
- A raw block tag: `<%== li(() => { %>q<% }) %>`. `packages/tse-compiler/lib/lexer.ts:93` and `:178` see a block only
  for `<%=`. Rails' `add_expression` tests `BLOCK_EXPR` whichever indicator is used (`erubi.rb:47-65`).

ERB renders all of them, because erubi emits the code as written
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:67-70`). A block call inside a
statement block (`<% if (yes) { times(2, (i) => { %>`, `case 1: {`, a bare `{`) works since
trails#11999. Raised in its review (findings 24 and 26).

## Acceptance criteria

- Each shape above renders its awaited values, or the compiler raises a `TseSyntaxError` that names the tag and says to
  write the call as its own statement.
- The synchronous helper's block error reaches the render, or the docs in `packages/actionview/CLAUDE.md` name the gap.
- The two `<%= %>` / `<%== %>` forms render as ERB renders them.
- An Array predicate's block (`xs.some((x) => { %>…`) keeps its synchronous answer.
- `packages/tse-compiler/test/emit-js.trails.test.ts` covers each shape.
