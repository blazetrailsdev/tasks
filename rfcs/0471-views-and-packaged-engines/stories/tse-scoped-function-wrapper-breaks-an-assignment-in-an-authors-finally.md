---
title: "An assignment in an author's own finally reports a false TS2366 in a built view"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12152
claim: "2027-01-01T02:51:35Z"
assignee: "tse-await-in-an-output-tag-maps-to-the-wrong-column"
blocked-by: null
closed-reason: null
---

## Context

Follow-up of `tse-author-try-finally-reports-a-false-missing-return`, which took every branch and tracked assignment out of the wait that a built view inserts. One cause is left, and it is in the wrapper and not in the wait.

In a template with a block in a synchronous function, `OPEN_SCOPED_FUNCTION` / `CLOSE_SCOPED_FUNCTION` in `packages/tse-compiler/lib/emit-js.ts` put an async function's body in `try { ... } finally { ... }`. With TypeScript 5.9 (`typescript-5`, which types the built views), this function then reports a false TS2366:

`async function f(n: 'a' | 'b'): Promise<string> { try { switch (n) { case 'a': return 'a'; case 'b': return 'b' } } finally { open = false; done() } }`

On plain TypeScript 5.9 it reports nothing. It reports TS2366 as soon as the body is in an outer `try { ... } finally { }`, even an empty one. An assignment or an initialized `const` in the author's `finally`, with a statement after it, is enough. In `typescript.js` 5.9.3: `createFlowMutation` adds the assignment to the outer `try`'s exception label as well (`currentExceptionTarget`), so the flow node is `Shared`, and `isReachableFlowNodeWorker` caches it as reachable when it checks the next statement, before `functionHasImplicitReturn` reads the end of the function. A class method is affected in the same way as a function declaration:

`class f { async m(n: 'a' | 'b'): Promise<string> { try { done(); switch (n) { case 'a': return 'a'; case 'b': return 'b' } } finally { open = false; done() } } }`

So is an initialized `const`: `finally { const q = later(1); done() }`. Plain TypeScript 5.9 accepts both. An arrow or a function expression is not affected, because its end is read first.

The same holds for a block helper's call in the author's `finally`, whose inserted code (`OPEN_AWAITED_CALL`, `OPEN_THENABLE_CALL`, `SETTLE_CALL`) still holds assignments and conditionals.

An author's own branch in a `finally` (`finally { if (open) close() }`) reports TS2366 on plain TypeScript 5.9 too, so it is not part of this story.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`, `add_code`), so the author's code must type-check as it does outside a template.

## Acceptance criteria

- The converged shape: the function and the class method above type-check, with an assignment and with an initialized `const` in the `finally`, in a built view, either because the author's body is in no inserted `try`, or because the views are typed with TypeScript 7.
- So does an author's `finally` that holds a block helper's call spanning tags.
- A function that does lack a final `return` is still reported.
- All are cases in `packages/trails-tsc/test/build-views-typing.trails.test.ts`.
