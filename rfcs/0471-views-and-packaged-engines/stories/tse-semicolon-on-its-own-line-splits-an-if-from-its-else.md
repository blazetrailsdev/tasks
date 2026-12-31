---
title: "tse-semicolon-on-its-own-line-splits-an-if-from-its-else"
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

`statementEnds` in `packages/tse-compiler/lib/emit-js.ts` (~:570) takes a newline as the end of a statement even when the next character is the author's `;`. `waitedStatements` then puts `CLOSE_RETURN` before that `;`, which becomes an empty statement and splits an `if` from its `else` (trails#12112, review finding 32).

In a template with a block in a synchronous function, `const g = () => { times(1, (i) => { %><%= later(i) %><% }); return 1 }`, and a real newline before the `;`:

- `if (no) return` / `; else g()` compiles without the wait, and reports `Declaration or statement expected` with it.
- `var q = 1` / `; else`, `return g()` / `; else`, `break` / `; else` and `do var q = 1` / `; while (no)` fail the same way.

ERB emits a tag as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:65-68`, `add_code`), so the author's layout must not matter.

The reviewer tried this in place, with the `return` and `var` forms compiling and `emit-js.trails.test.ts` and `tse.test.ts` passing:

`if (after === "" || after.startsWith(";") || before.endsWith(";")) continue;`

## Acceptance criteria

- The converged shape: a newline before a `;` does not end the statement, so the five forms above compile and render as they do without a block in a synchronous function.
- `return` / `;[1].forEach(g)` still works.
- The templates are in the table "a block inside a synchronous function" in `packages/tse-compiler/test/emit-js.trails.test.ts`.
