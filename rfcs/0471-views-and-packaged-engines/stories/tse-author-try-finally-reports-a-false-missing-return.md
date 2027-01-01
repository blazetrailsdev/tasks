---
title: "An exhaustive switch in an author's own try/finally reports a false TS2366"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12145
claim: "2027-01-01T01:28:42Z"
assignee: "tse-author-try-finally-reports-a-false-missing-return"
blocked-by: null
closed-reason: null
---

## Context

A built view reports a false TS2366 ("Function lacks ending return statement") for valid author code, when the template has a block in a synchronous function. It was listed as a limit in trails#12136.

With `const g = () => { times(1, (i) => { %><%= later(i) %><% }) };` in the template, this function is reported:

`async function f(n: 'a' | 'b'): Promise<string> { try { switch (n) { case 'a': return 'a'; case 'b': return 'b' } } finally { done() } }`

`scopedFunctions` in `packages/tse-compiler/lib/emit-js.ts` wraps the body in `try { ... } finally { ... }` (`OPEN_SCOPED_FUNCTION`, `CLOSE_SCOPED_FUNCTION`), and `waitedStatements` adds a wait to the author's own `finally`. TypeScript 5.9, which types the built views, loses the unreachable end when a nested inner `finally` holds a branch, and the inserted wait is one (the default in the destructuring of `AWAIT_PENDING`, or a conditional such as `_tseI(_tseT) && ...`). It does the same on plain TypeScript. TypeScript 7.1 does not.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`, `add_code`), so the author's code must type-check as it does outside a template.

## Acceptance criteria

- The converged shape: the function above type-checks in a built view, either because the inserted wait holds nothing TypeScript 5.9 reads as a branch, or because the views are typed with TypeScript 7.
- A function that does lack a final `return` is still reported.
- Both are cases in `packages/trails-tsc/test/build-views-typing.trails.test.ts`.
