---
title: "tse-async-function-body-is-wrapped-and-changes-its-meaning"
status: in-progress
updated: 2026-12-31
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12136
claim: "2026-12-31T22:21:57Z"
assignee: "tse-async-function-body-is-wrapped-and-changes-its-meaning"
blocked-by: null
closed-reason: null
---

## Context

`OPEN_SCOPED_FUNCTION` in `packages/tse-compiler/lib/emit-js.ts` (trails#12112) wraps the body of a multi-tag `async` function in `return _tseStore.run(_tseM(), async () => { ... })`, in a template that has a block in a synchronous function. ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`), but the wrapper changes what the author's code means:

- `<% async function h(n) { %>[<%= n %>]<% var n = 7; %><%= n %><% } await h(2) %>` renders `[undefined]7`, not `[2]7`: the `var` now hides the parameter.
- `const h: () => Promise<'a' | 'b'> = async () => { %>x<% return 'a' }` reports `Promise<string>` is not assignable. `await` on the run and an inner function call widen the literal too.

Also, `effectNames` reads only the template's source, so `if (!m) process.exit(); m.length` reports `'m' is possibly 'null'`: `_tseT = f()` does not narrow.

The limits are documented in `packages/actionview/CLAUDE.md`, "A block outlives a synchronous helper".

## Acceptance criteria

- The converged shape is the author's body as written, as `add_code` emits it: the three templates above behave and type-check as they do without a block in a synchronous function.
- Tests cover them in `packages/tse-compiler/test/emit-js.trails.test.ts` and `packages/trails-tsc/test/build-views-typing.trails.test.ts`, and the paragraph in `packages/actionview/CLAUDE.md` is removed.
- The error and hang cases for `async` functions, methods and callbacks in the table "a block inside a synchronous function" still pass.
