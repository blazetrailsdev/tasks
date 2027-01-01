---
title: "An error after an await in an output tag of an async function maps to the wrong column"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12152
claim: "2027-01-01T02:51:35Z"
assignee: "tse-await-in-an-output-tag-maps-to-the-wrong-column"
blocked-by: null
closed-reason: null
---

## Context

Found in the review of trails#12145; `main` had it before that PR.

In a template with a block in a synchronous function, an error after an `await` in an output tag of an async function is reported at the wrong column:

`<% const g = () => { times(1, (i) => { %><%= later(i) %><% }) }; %>`
`<% async function f() { %><%= await take(nope) %><% } %>`

`nope` is at source column 41 of the second line and maps to 61. The author's `await` is emitted as `_tseEnter(_tseH)(await _tseLeave(_tseH)( take(nope)/*_tse*/))`. For an output tag, `lineMappings` in `packages/trails-tsc/lib/plugins/tse.ts:116-191` takes the whole expression as one anchor and gives it one mapping at its start and one at its end, so the inserted text shifts every column after the `await`. A statement tag does not have this, because its columns go through `insertionRuns` in the same file, which skips the `INSERTIONS`.

ERB keeps a tag's code as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:42-63`, `add_expression`), and `ActionView::Template::Handlers::ERB#translate_location` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb.rb`) maps an error back to the author's column.

## Acceptance criteria

- The converged shape: an output tag's expression that holds inserted text is mapped in runs, as a statement tag is, so `nope` above maps to column 41.
- The same holds for an output with two `await`s, and for a one-character name after an `await`.
- The cases are in `packages/trails-tsc/test/plugins/tse.test.ts`.
