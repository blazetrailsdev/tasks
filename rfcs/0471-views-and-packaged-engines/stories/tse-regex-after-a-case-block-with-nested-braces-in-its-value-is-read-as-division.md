---
title: "TSE: a regex after a case block with nested braces in its value is read as division"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12112
claim: "2026-12-31T11:29:45Z"
assignee: "tse-async-value-in-a-block-inside-a-synchronous-function-renders-as-a-promise"
blocked-by: null
closed-reason: null
---

## Context

Found in the last review of trails#12102. In `packages/tse-compiler/lib/emit-js.ts:551`, `BLOCK_OPEN_RE` reads the `{` after
`case <value>:` as a statement block. Its `case\b(?:[^;{}]|\{[^;{}]*\})*?` allows one level of braces in the value and no `;`
inside them. With a deeper value the block is not recognised, so a `/` after its `}` is read as division, and brackets and quotes in
the regex count as code. With L as `times(1, (i) => { %><%= later(i) %><% })`, both of these emit `await` in a non-async block in an
async render, and should render `a0z`:

- `<% switch (1) { case id({ a: { b: 1 } }).a.b: { %>a<% } /["]/.test('a'); L } %>z`
- `<% switch (1) { case val(() => { return 1; }): { %>a<% } /["]/.test('a'); L } %>z`

It was so before trails#12102 as well. ERB emits a tag's code as written:
`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68` (`add_code` -> `super`).

Converged shape: match the `case` head on code whose closed brackets are emptied, instead of nesting braces in the regex.
`startsStatement` already receives that code as `whole`, and `condensed` drops what is before a `;` at each level. `splitBlocks`
tests the same regex and needs the same head.

## Acceptance criteria

- Both templates above render `a0z`, with a test for each in `packages/tse-compiler/test/emit-js.trails.test.ts`.
- `case 1: { done() } const w = no ? 1 : { k: 1 } / 2` still reads the `/` as division.
