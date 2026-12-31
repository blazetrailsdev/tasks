---
title: "tse-one-tag-async-function-shares-the-scope-of-its-caller"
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

In `packages/tse-compiler/lib/emit-js.ts` (~:1631), `openedScope` gives an `async` function its own scope (`OPEN_SCOPED_FUNCTION`) only when its body spans tags, and never when it is a generator. An `async` function or async generator written in one tag runs in its caller's scope, so the caller can take, and raise, the error of a block that the function would catch (trails#12112).

With `const g = () => { times(1, () => { %><%= failLater() %><% }) }`, where `times` is synchronous and `failLater` rejects after 12 ms:

- `<% const h = async () => { try { await later(1); g(); await later(1, 15) } catch { done() } }; const p = h() %>a<%= later(1, 5) %>b<%= later(2, 30) %><% await p %>z` renders `a` and then raises the block's error from the render.
- With `%>i<%` before the `try`, so that the body spans tags, it renders `ia1b2z`: the function's own `catch` takes the error.
- `async function* h() { try { await later(1); g(); await later(1, 15); yield 1 } catch { done() } }` with `const p = h().next()` behaves the same: the one-tag form raises, the multi-tag form renders `ia1b2z`.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`, `add_code`), so in Ruby the block's error is raised inside the method that ran it, and that method's `rescue` takes it wherever its tags fall.

The limit is documented in `packages/actionview/CLAUDE.md`, "A block outlives a synchronous helper". The body wrapper has limits of its own, in `tse-async-function-body-is-wrapped-and-changes-its-meaning`: do not spread them to one-tag functions.

## Acceptance criteria

- The converged shape: how many tags a function's body spans does not change which `catch` takes the error. The one-tag `async` function and the one-tag async generator above render `a1b2z`.
- Both templates are in the table "a block inside a synchronous function" in `packages/tse-compiler/test/emit-js.trails.test.ts`.
- The paragraph on one-tag `async` functions and async generators is removed from `packages/actionview/CLAUDE.md`.
