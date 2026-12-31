---
title: "tse-statement-with-a-multi-tag-literal-does-not-wait-at-its-end"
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

In `packages/tse-compiler/lib/emit-js.ts`, `statement` in `waitedStatements` returns at a `}` or `]` that closes an object or array literal opened in an earlier piece, so a statement that holds a multi-tag function in a literal does not wait at its own end (trails#12112).

With `const g = () => { times(1, () => { %><%= failLater() %><% }) }`:

- `<% const o = { a: g(), m() { %>x<% } }; try { done() } catch { %>c<% } %>z` renders `cz`: an unrelated `catch` takes the error. `const o = [g(), () => { %>x<% }]` does the same.
- In one tag, `const o = [g(), 1]; try { done() } catch { ... }` raises the error at the end of the statement, as documented.
- With `g` writing `0`, `const o = { a: g(), async m() { %>x<% return 3 } }; await o.m()` gives `x0z`.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`), so in Ruby the block has finished, and its error is raised, inside the statement that ran it.

## Acceptance criteria

- The converged shape: such a statement waits after its last piece, so both `try` forms above raise the block's error and the last one gives `0xz`.
- The templates are in the table "a block inside a synchronous function" in `packages/tse-compiler/test/emit-js.trails.test.ts`.
- The sentence on literals that span tags is removed from `packages/actionview/CLAUDE.md`, "A block outlives a synchronous helper".
