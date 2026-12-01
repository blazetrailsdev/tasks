---
title: "actionview's Rendering, Layouts and LookupContext accessors drop the carrier"
status: draft
updated: 2026-12-01
rfc: "0000-finish-deleting-the-ruby-compat-module-carrier"
cluster: no-ruling
packages: [actionview]
deps: [actionpack-rendering-chain-drops-super-method]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

4 `new Module(` and 5 `superMethod(` sites remain in `packages/actionview/lib`: `layouts.ts:48` (`LayoutConditions`), `layouts.ts:254` (`Layouts`), `rendering.ts:318` (`Rendering`), and `lookup-context.ts:27` (`Accessors`, built as `Object.assign(new Module(), { DEFAULT_PROCS })`).

`ActionView::Rendering` and `Layouts` are included by `AbstractController` classes and call `super` into actionpack's rendering chain.

## Acceptance criteria

- [ ] No `new Module(` or `superMethod(` is left in `packages/actionview/lib`.
- [ ] `LookupContext::Accessors` is a plain-object module with `DEFAULT_PROCS` as a constant member (a capitalised name is not copied).
- [ ] `super` sites follow the inline-or-`rbCallSuper` rule of `actionpack-rendering-chain-drops-super-method`.
- [ ] `pnpm parity:modules:tighten` lowers actionview's marks to 0.
