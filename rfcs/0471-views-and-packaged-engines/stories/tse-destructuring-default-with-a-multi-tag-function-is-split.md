---
title: "tse-destructuring-default-with-a-multi-tag-function-is-split"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12136
claim: "2026-12-31T23:23:48Z"
assignee: "tse-destructuring-default-with-a-multi-tag-function-is-split"
blocked-by: null
closed-reason: null
---

## Context

In `packages/tse-compiler/lib/emit-js.ts`, a destructuring declaration whose default holds a multi-tag function is split after the inner `}` when the pattern goes on. Found in the review of trails#12136; `main` had it before that PR.

With `const g = () => { times(1, (i) => { %><%= later(i) %><% }) };` in the template, `<% const { a = { m() { %>i<% return 4 } }, b } = { b: 2 }; g() %>` does not compile: the emitted statement ends before `, b }`.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`, `add_code`).

## Acceptance criteria

- The converged shape: the template above compiles, and `a.m()` writes `i` and returns `4`.
- The template is in the table "a block inside a synchronous function" in `packages/tse-compiler/test/emit-js.trails.test.ts`.
