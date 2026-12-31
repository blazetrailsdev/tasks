---
title: "tse-return-of-a-multi-tag-literal-escapes-its-try"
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
claim: "2026-12-31T22:51:15Z"
assignee: "tse-return-of-a-multi-tag-literal-escapes-its-try"
blocked-by: null
closed-reason: null
---

## Context

`resumed` in `waitedStatements` (`packages/tse-compiler/lib/emit-js.ts`) waits at the end of a statement that holds an object or array literal that spans tags, for a declaration, a `var` and an expression. It skips a `return`: the wait has to run after the returned value is evaluated, so it needs `OPEN_RETURN` in the piece that opens the statement and `CLOSE_RETURN` in the piece that ends it, and `statement` returns before it inserts the first one when a bracket is still open.

With `const g = () => { times(1, () => { %><%= failLater() %><% }) }`:

- `<% const h = async () => { try { return { a: g(), m() { %>x<% } } } catch { %>c<% } }; await h() %>z` raises the block's error from the end of `h`, and the `catch` around the `return` does not take it.
- In one tag, `return [g(), 1]` in the same `try` renders `cz`.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`, `add_code`), so in Ruby the block has finished, and its error is raised, inside the `return` statement.

## Acceptance criteria

- The converged shape: a `return` of a literal that spans tags waits before it leaves its `try`, so the first template above renders `cz`.
- The template is in the table "a block inside a synchronous function" in `packages/tse-compiler/test/emit-js.trails.test.ts`.
- The sentence on such a `return` is removed from `packages/actionview/CLAUDE.md`, "A block outlives a synchronous helper".
