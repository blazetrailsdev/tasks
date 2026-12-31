---
title: "tse-method-after-a-block-in-the-same-literal-stays-synchronous"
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

`opensFunction` in `packages/tse-compiler/lib/emit-js.ts` decides whether a `{` opens a synchronous method by reading the
text of one node. When a template block comes earlier in the same object literal or ternary, the literal's own `{` (or the
ternary's `?`) is in an earlier node, so `enclosing` returns -1 or `isOperandNext` finds no `?`, and the object is not
recognised. A method named like a keyword, or with its brace on the next line, is then compiled as if it could await.
A method with an ordinary name and its brace on the same line is not affected. Found in review of trails#12073.

With X as `() => { %>x<% }`:

- `<% const o = { a: times(1, X), m()\n { return times(1, X) } }; %><%= o.m() %>` is
  `SyntaxError: Unexpected identifier '_tseW'` and should render `xxT`. The same with the method nested in `b: { … }`.
- `<% const o = yes ? { if() { return times(1, X) } } : { if() { return times(1, X) } }; %><%= o.if() %>` is the same error
  and should render `xT`.
- `val(() => { %>x<% const o = { a: times(1, X), if() { return 1 } }; o.if() })` returns `1` and should return `undefined`.

Rails emits a tag's code as written: `vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`
(`add_code` -> `super`).

Converged shape: `stepsOf` already keeps the open brackets across nodes in `brackets`. Record there whether a `{` opened an
object literal or a class body, and whether a ternary is open, and let `opensFunction` read it.

## Acceptance criteria

- The three forms above, and the method nested in `b: { … }`, give the results named above, with a test for each in
  `packages/tse-compiler/test/emit-js.trails.test.ts`.
- `<% lab: { if (yes) { %><%= later(1) %><% } } %>` and the other block forms tested there still await.
