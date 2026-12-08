---
title: "Console: a kept top-level const stays constant, as in Node's REPL"
status: in-progress
updated: 2026-12-08
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11255
claim: "2026-12-08T11:49:55Z"
assignee: "error-page-template-line-on-non-v8-stacks"
blocked-by: null
closed-reason: null
---

## Context

trails#11227 gave the playground console REPL semantics: `consoleLine` (`packages/browser-runtime/lib/modules.ts`) runs each input inside `with (__scope)` and rewrites every top-level `const` / `let` / `var` / `function` / `class` into an assignment on `__scope` (`consoleScope` in `packages/browser-runtime/lib/main.ts`), so bindings persist and reassignments are live. As a consequence a kept `const` is reassignable: `const x = 1` then `x = 2` succeeds, where Node's REPL and browser devtools raise `TypeError: Assignment to constant variable.`

## Acceptance criteria

- [ ] A top-level `const` kept by the console raises `TypeError: Assignment to constant variable.` on a later assignment (for example, define it on `__scope` as a non-writable property and make the `with` body detect the failed write, or keep a const-name set and reject assignments to it in `consoleLine`).
- [ ] Redeclaring a kept `const` or `let` with `const` or `let` raises `SyntaxError: Identifier 'x' has already been declared`, as Node's REPL does.
- [ ] Unit tests in `packages/website/playground/test/console-line.test.ts` cover both.
