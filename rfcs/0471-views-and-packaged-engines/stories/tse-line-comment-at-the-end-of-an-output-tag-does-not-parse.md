---
title: "A line comment at the end of an output tag does not parse"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12179
claim: "2027-01-01T19:21:42Z"
assignee: "tse-line-comment-at-the-end-of-an-output-tag-does-not-parse"
blocked-by: null
closed-reason: null
---

## Context

Found after trails#12170, and not caused by it. An output tag whose code ends in a `//` comment does not parse when the newline is before the `%>`:

- `<%= name // c\n %>` in `virtualizeTse`: "')' expected.". `emitNode` in `packages/trails-tsc/lib/plugins/tse.ts` trims `node.value`, so the newline is lost and the comment takes the `));` that closes the append. `compileJs` keeps the newline and is right.
- `<%= yield // c\n %>` in both emitters: "Argument expression expected.". `layoutSection` in `packages/tse-compiler/lib/emit-js.ts` reads the comment as the section name, and it compiles to `_(// c)` and `context.yield(// c)`.
- `<%= yield /* c */ %>` parses but calls `_(/* c */)` in `compileJs`, which is the sectioned form, where the tag is a bare `yield`.

ERB writes the tag's code between the parentheses untrimmed, newline included (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:42-63`, `add_expression`: `src << "(" << code << ")"`), so the newline ends the comment and a comment is never an argument.

Converged shape: the emitted code keeps the newline that ends a trailing line comment, and a `yield` followed only by comments is a bare `yield`.

## Acceptance criteria

- `<%= name // c\n %>` and `<%== name // c\n %>` parse and render `name` in `compileJs` and in `virtualizeTse`.
- `<%= yield // c\n %>` and `<%= yield /* c */ %>` read the layout's content with no section name in both.
- A `//` inside a string or a URL literal is not read as a comment.
- The cases are in `packages/tse-compiler/test/emit-js.trails.test.ts` and `packages/trails-tsc/test/plugins/tse.test.ts`, and fail on `main`.
