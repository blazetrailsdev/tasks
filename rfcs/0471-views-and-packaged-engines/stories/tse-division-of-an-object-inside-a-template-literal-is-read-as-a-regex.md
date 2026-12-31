---
title: "TSE: division of an object inside a template literal is read as a regex"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12102
claim: "2026-12-31T02:18:37Z"
assignee: "tse-division-of-an-object-inside-a-template-literal-is-read-as-a-regex"
blocked-by: null
closed-reason: null
---

## Context

Regression from trails#12096, found in its last review. In `packages/tse-compiler/lib/emit-js.ts`, `startsStatement` tests the code
before a `{` with `BLOCK_OPEN_RE`, which also matches the `{` of a `${`. So an object literal right after `${` is taken for a
statement block, and a `/` after its `}` is read as a regex. Sync and async:

- ``<% const h = `${{ k: 1 } / 2}` %><%= h %>`` is a syntax error and should render `NaN`.
- ``<% const h = `${times(1, () => { %>x<% })}b${{ k: 1 } / 2}` %><%= h %>`` is one too. It failed before trails#12096 as well.

`${{ k: 4 }.k / 2}` and `${id({ k: 1 }) / 2}` work. ERB emits a tag's code as written:
`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68` (`add_code` -> `super`).

Converged shape: `startsStatement` returns false when the code before the `{` ends in `${`
(`if (/\$\{\s*$/.test(head)) return false;` ahead of the `BLOCK_OPEN_RE` test). The second form also needs `splitLiterals` to know
that the piece it resumes at starts inside a `${`.

## Acceptance criteria

- Both templates above render what the same code gives as plain JavaScript, with a test for each in
  `packages/tse-compiler/test/emit-js.trails.test.ts`.
- A `/` after the `}` of a statement block is still a regex start.
