---
title: "tse-block-call-on-an-inline-function-or-class-is-not-awaited"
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

In an async render, `callee` in `packages/tse-compiler/lib/emit-js.ts` does not wrap these calls, so an async value in their
block renders as `[object Promise]`. With N as `(i) => { %><%= later(i) %><% }`:

- `<% const h = function () { return times }()(1, N) %>`
- `<% const h = new class { times = times }().times(1, N) %>`
- `<% let q: number\n [times][0](1, N) %>`: a line that starts with `(`, `[` or a template literal after a declaration or a type
  with no `;`.

`packages/actionview/CLAUDE.md`, "A block outlives a synchronous helper", lists them as staying synchronous. ERB renders all of
them: `vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68` (`add_code` -> `super`) emits a
tag's code as written.

Converged shape: `callee` steps over a function or class expression in operand position (`classStart` already finds a class), and
starts a new statement, with its separator, at the third form's line.

## Acceptance criteria

- Each form renders `0`, with a test in `packages/tse-compiler/test/emit-js.trails.test.ts`, and still renders with a
  synchronous block.
- The matching bullet is removed from `packages/actionview/CLAUDE.md`.
