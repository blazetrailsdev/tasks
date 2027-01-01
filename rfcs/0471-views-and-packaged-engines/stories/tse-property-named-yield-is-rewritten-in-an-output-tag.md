---
title: "tse-property-named-yield-is-rewritten-in-an-output-tag"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12179
claim: "2027-01-01T19:21:42Z"
assignee: "tse-line-comment-at-the-end-of-an-output-tag-does-not-parse"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12170. `main` has it before that PR.

A property named `yield` in an output tag is rewritten as if it were the layout's `yield`, and the code does not parse:

- `<%= take({ yield: nope }) %>` virtualizes to `take({ (await yield): nope })` at top level. `awaitFlowReads` in `packages/tse-compiler/lib/emit-js.ts` matches `yield` by `FLOW_READ_RE`, which does not look at a following `:`. `compileJs` uses the same function.
- `<%= take({ yield, nope }) %>` virtualizes to `take({ context.yield(), nope })`. `embeddedYields` in `packages/trails-tsc/lib/plugins/tse.ts` replaces a shorthand property's name with a call.

ERB keeps an output tag's code as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:42-63`, `add_expression`).

## Acceptance criteria

- `{ yield: nope }` keeps its key in `compileJs` and in `virtualizeTse`.
- `{ yield, nope }` passes the layout's content under the key `yield` in both.
- `a ? yield : b` still reads the layout's content.
- The cases are in `packages/tse-compiler/test/emit-js.trails.test.ts` and `packages/trails-tsc/test/plugins/tse.test.ts`, and fail on `main`.
