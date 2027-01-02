---
title: "tse-flow-read-in-a-synchronous-method-is-awaited"
status: in-progress
updated: 2027-01-01
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12192
claim: "2027-01-01T22:59:35Z"
assignee: "action-text-content-load-hook-fires-at-first-reference"
blocked-by: null
closed-reason: null
---

## Context

Found while working on trails#12179, and on `main` before it.

A flow read inside a synchronous method of an object or class in an output tag is awaited, so the code does not parse: `<%= take({ foo() { return contentFor("x") } }) %>` compiles in async `compileJs` to `take({ foo() { return (await contentFor("x")) } })`, and `new (class { foo() { return contentFor("x") } })()` does the same. With the word `yield` anywhere in the tag (`take({ foo() { return contentFor("x") }, yield: 1 })`) the call is left alone and the code parses.

`awaitFlowReads` in `packages/tse-compiler/lib/emit-js.ts` skips a function's body by `=>`, by `function`, or by a brace in `ownYieldBodies`, and `ownYieldBodies` returns no braces when the code does not contain `yield`. `virtualizeTse` calls the same function.

ERB keeps an output tag's code as written (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/handlers/erb/erubi.rb:42-63`, `add_expression`).

The converged shape: a flow read in a synchronous method's body is emitted as the author wrote it, whether or not the tag contains `yield`.

## Acceptance criteria

- `take({ foo() { return contentFor("x") } })` and the class form parse in `compileJs` and in `virtualizeTse`, with no `await` in the method.
- A flow read beside the method, `take({ foo() {}, a: contentFor("x") })`, is still awaited.
- The cases are in `packages/tse-compiler/test/emit-js.trails.test.ts` and `packages/trails-tsc/test/plugins/tse.test.ts`, and fail on `main`.
