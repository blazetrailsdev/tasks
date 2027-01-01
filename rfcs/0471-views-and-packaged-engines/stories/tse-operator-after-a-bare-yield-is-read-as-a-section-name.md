---
title: "An operator after a bare yield in an output tag is read as the section name"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12170
claim: "2027-01-01T16:22:08Z"
assignee: "tse-class-after-a-function-with-a-generic-return-type-does-not-parse"
blocked-by: null
closed-reason: null
---

## Context

Found after trails#12152 while measuring the columns of a tag that holds a `yield`.

An output tag that starts with a bare `yield` and goes on with an operator is read as `yield` with a section name:

- `<%= yield + nope %>` compiles to `_ob.append(_(+ nope))` in `compileJs` and to `context.yield(+ nope)` in `virtualizeTse`. It asks the layout for a section named by `+nope`, and the content is never added to `nope`.
- `<%= yield || nope %>` and `<%= yield ?? nope %>` compile to `_(|| nope)` and `_(?? nope)`, which do not parse.

`YIELD_EXPR_RE` in `packages/tse-compiler/lib/emit-js.ts:2598` takes any text after `yield` and a space as the argument (`\s+([\s\S]*?)`). `blockCall` in the same file and `contextYield` in `packages/trails-tsc/lib/plugins/tse.ts` both use it.

ERB emits the tag's code as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:42-63`, `add_expression`), and Ruby reads a spaced binary operator after `yield` as an operator on its result. With Ruby 3.3, `def f(nope); yield + nope; end; f(1) { |*a| p a; 10 }` prints `[]` and answers `11`.

## Acceptance criteria

- `<%= yield + nope %>`, `<%= yield || nope %>`, `<%= yield ?? nope %>` and `<%= yield ? a : b %>` read the layout's content with no section name and apply the operator to it, in `compileJs` and in `virtualizeTse`.
- `<%= yield %>`, `<%= yield "sidebar" %>`, `<%= yield("sidebar") %>` and `<%= yield name %>` are unchanged.
- The cases are in `packages/tse-compiler/test/emit-js.trails.test.ts` and `packages/trails-tsc/test/plugins/tse.test.ts`, and fail on `main`.
