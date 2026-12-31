---
title: "tse-code-tag-ending-in-an-object-literal-does-not-parse"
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

`emitNode` (`packages/tse-compiler/lib/emit-js.ts`) leaves out the `;` after a `<% %>` tag whose code ends in `}`, to keep
`<% } %><% else { %>` together. It does so for the `}` of an object literal too, and what follows is written on the same
line, so the output does not parse:

- `<% const o = { k: 1 } %><%= o.k %>` raises `Unexpected identifier '_ob'`.
- `<% const o = { h: times(1, () => { %>x<% }), k: 1 } %><%= o.h %>` does the same.

The virtualized form (`emitNode` in `packages/trails-tsc/lib/plugins/tse.ts`) leaves it out as well, and is saved only by
its line break. ERB renders both, because erubi ends a code tag with a newline or `;`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:72-75` calls erubi's `add_code`).

## Acceptance criteria

- Both templates above render, in a synchronous compile and an async one.
- A `}` that closes a statement block still takes `else`, `catch`, `finally` and `while` from the next tag.
- `packages/tse-compiler/test/emit-js.trails.test.ts` covers each shape.
