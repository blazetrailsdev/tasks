---
title: "tse-tracked-block-answer-is-typed-any"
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
claim: "2026-12-31T22:21:57Z"
assignee: "tse-async-function-body-is-wrapped-and-changes-its-meaning"
blocked-by: null
closed-reason: null
---

## Context

In `packages/tse-compiler/lib/emit-js.ts`, a tracked block (`OPEN_SCOPED_BODY`, `CLOSE_SCOPED_BLOCK` and `CLOSE_SYNC_BLOCKS` in `INSERTIONS`) starts through `_tseRun` and returns `_tseA`, declared as `Object()._`. Both are `any`, so the block's answer is typed `any`.

`<% const k = () => { const h = val(() => { %>a<%= id(1) %><% return 7 }); h.nope } %>` reports nothing when `val` returns what its block returns, and a wrong return type of the block is not reported either. A block that holds only text keeps its type. Tracked blocks at the top level of a template already did this before trails#12112, which extended them to synchronous functions.

ERB emits the tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`), so the author's own types should hold.

## Acceptance criteria

- `h.nope` above is reported in a built view, at the top level of a template and inside a synchronous function, with a test in `packages/trails-tsc/test/build-views-typing.trails.test.ts`.
- A block whose return type does not match the helper's parameter is reported.
- The inserted strings stay plain JavaScript and in `INSERTIONS`, and the tests in `packages/tse-compiler/test/emit-js.trails.test.ts` pass.
