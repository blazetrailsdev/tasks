---
title: "A multi-tag async method that calls a function as a statement throws _tseV is not defined"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12145
claim: "2027-01-01T01:28:42Z"
assignee: "tse-author-try-finally-reports-a-false-missing-return"
blocked-by: null
closed-reason: null
---

## Context

An `async` method that spans tags and calls a function as a statement fails at run time when the template has no block in a synchronous function. Found in the review of trails#12136; `main` had it before that PR.

- `<% class K { async n() { %>x<% done(); return 3 } } const v = await new K().n() %><%= v %>z` throws `ReferenceError: _tseV is not defined`. It should render `x3z`.
- `<% const o = { async n() { %>x<% done(); return 3 } }; const v = await o.n() %><%= v %>z` fails the same way.
- `async function n() { ... }` with the same body works.

The statement call becomes `_tseV = done(), ...`, but the method's body gets no `let _tseV = Object();`. `openedScope` in `packages/tse-compiler/lib/emit-js.ts` inserts that declaration (`DECLARE_VALUE`) for a function or an arrow. With a block in a synchronous function (`waits`) the body gets `OPEN_SCOPED_FUNCTION`, which declares it.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`, `add_code`).

## Acceptance criteria

- The converged shape: both templates above render `x3z`, with the declaration inserted in an `async` method's body as it is in an `async` function's.
- Both templates are in `packages/tse-compiler/test/emit-js.trails.test.ts`.
