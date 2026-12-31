---
title: "tse-scanner-reads-three-rare-type-and-class-forms"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12096
claim: "2026-12-31T00:18:54Z"
assignee: "tse-block-call-on-an-inline-function-or-class-is-not-awaited"
blocked-by: null
closed-reason: null
---

## Context

The scanner in `packages/tse-compiler/lib/emit-js.ts` misreads three rare forms, each a `SyntaxError` in an async render
where it compiled before trails#12073. Found in review of that PR. With X as `() => { %>x<% }`:

- `<% let q: (typeof xs)[0]\n [times][0](1, X) %>`: `ENDS_AT_LINE_RE` excludes `(` from a declared type, so the next line is
  read as part of it. Should render `x`.
- `if (xs.length < 2 | xs.length >\n 2)` in a block: a single `|` does not stop `typeArgumentsStart`, so `<` and `>` are read
  as type arguments. A union inside real type arguments (`id<A | B>(…)`) must still be read as one.
- `<% class K extends class extends class { r = 1 } { q = 1 } { p = times(1, X) } %><%= new K().p %>`: `splitBlocks` takes
  `{ q = 1 }` for a statement block and cuts the class there. Should render `xT`.

Rails emits a tag's code as written: `vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`
(`add_code` -> `super`).

## Acceptance criteria

- Each form above renders as it did before trails#12073, with a test in
  `packages/tse-compiler/test/emit-js.trails.test.ts`.
- The second form is dropped, because its premise is false: `if (xs.length < 2 | xs.length >\n 2)` is not valid TypeScript, in a block
  or outside one. TypeScript, esbuild and Node's type stripping read `<2 | xs.length>` before a line break as type arguments, and
  it did not render before trails#12073 either. What renders is the comparison with an operand that cannot be a type:
  `if (xs.length < 2 | id(3) >\n 2)`.
