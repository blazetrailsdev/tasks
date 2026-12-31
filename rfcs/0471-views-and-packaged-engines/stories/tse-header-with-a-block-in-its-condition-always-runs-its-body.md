---
title: "tse-header-with-a-block-in-its-condition-always-runs-its-body"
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

In `packages/tse-compiler/lib/emit-js.ts`, where a control header holds a template block in its condition and its body is a
helper call on the next line, the body always runs, with no error. With X as `() => { %>x<% }` and Y as `() => { %>y<% }`:

- `<% if (!(times(1, X).length))\n times(1, Y) %>` renders `xy`, and should render `x`.
- The same with `view.times(1, Y)`, `raw(times(1, Y))` and `f({ b: Y })` as the body.

This was so before trails#12073 as well. The header's `)` is in a later node than its `if (`, so `statementAfterClose` cuts
the tag after it, and a `;` stands between the header and its body (`separatorAfter` does not see the `if`). `brackets` in
`stepsOf` already holds the open `(` across nodes, and can record that it belongs to a control header.

Rails emits a tag's code as written: `vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`
(`add_code` -> `super`).

## Acceptance criteria

- The forms above render `x`, and render `xy` with the condition true, with a test for `if`, `while` and `for` in
  `packages/tse-compiler/test/emit-js.trails.test.ts`.
