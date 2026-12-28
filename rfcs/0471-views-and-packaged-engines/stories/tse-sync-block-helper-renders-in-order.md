---
title: "A synchronous block helper's TSE block renders in order"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages:
  - "tse-compiler"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "tse-sync-block-helper-renders-in-order"
blocked-by: null
closed-reason: null
---

## Context

trails#11306 made `isLoneCallWithBlock` in `packages/tse-compiler/lib/emit-js.ts` rewrite any bare helper call with a `<% %>` block to `await helper(..., async () => {`. A synchronous helper that yields, such as `times(2, (i) => { %><li><%= i %></li><% })`, calls the now-async block without awaiting it. The output renders out of order: `<li><li>0</li>1</li>` instead of `<li>0</li><li>1</li>`. In Rails a yielded ERB block runs to completion before `yield` returns (`actionview/lib/action_view/template/handlers/erb/erubi.rb`, block emit). trails#11311 had a test for this case and dropped it in its main merge.

## Acceptance criteria

- A synchronous block helper renders its yielded output in order. Either keep the block synchronous where the callee does not await it, or restrict the rewrite to helpers known to await their block.
- A test in `packages/tse-compiler/test/emit-js.trails.test.ts` renders `times(2, ...)` as `<li>0</li><li>1</li>END`.
