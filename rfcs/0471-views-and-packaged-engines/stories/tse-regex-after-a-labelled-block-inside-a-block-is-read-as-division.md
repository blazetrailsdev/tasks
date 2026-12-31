---
title: "TSE: a regex after a labelled block inside a block is read as division"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12102
claim: "2026-12-31T02:18:37Z"
assignee: "tse-division-of-an-object-inside-a-template-literal-is-read-as-a-regex"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12096. In `packages/tse-compiler/lib/emit-js.ts`, `isRegexStart` reads a `/` after a `}` as a regex only
when `startsStatement` finds that the `}` closes a statement block. `DECLARATION_RE` there accepts a label after the start of the
code, `;` or `}`, but not after `{`, where `lab:` can also be an object key. So the `/` is read as division, and brackets and quotes
in the regex count as code. With L as `(i) => { %><%= later(i) %><% }`, in an async render:

- `<% if (yes) { lab: { %>a<% } /["]/.test('a'); times(1, L) } %>z` renders `az` and should render `a0z`. No error.

It was so before trails#12096 as well. ERB emits a tag's code as written:
`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68` (`add_code` -> `super`).

Converged shape: for a `{` after `{ name:`, `startsStatement` looks at the outer `{`. It is a label when that one opens a statement
block, and a key when it opens an object literal (`isObject` tells them apart).

## Acceptance criteria

- The template above renders `a0z`, with a test in `packages/tse-compiler/test/emit-js.trails.test.ts`.
- A `/` after the `}` of an object that is a value in another object (`{ a: { k: 1 } / 2 }`) is still division.
