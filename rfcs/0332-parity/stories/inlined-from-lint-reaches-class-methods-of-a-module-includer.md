---
title: "inlined-from-lint-reaches-class-methods-of-a-module-includer"
status: draft
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A constructor in the file of a module whose `included` hook includes another module ports that module's includer. `includerOf` (`packages/parity/lib/api-compare/inlined-bodies.ts`) builds the class it stands for, and sets `mixinOrder: undefined`. `reachedHooks` (`packages/parity/lib/api-compare/lint-inlined-from.ts`) builds the singleton chain from `mixinOrder` alone, so that includer reaches no `ClassMethods`, and `parity api:inlined` rejects a valid tag that `parity api --calls` accepts.

Rails extends a Concern's `ClassMethods` onto the base when it is included (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/concern.rb:129-140`), so the includer does reach it.

Reproduction, on invented names: `Steps` is a Concern with `initialize` and `ClassMethods#new`, `SteppedTask` includes it from its `included` hook, and `Base`, in `stepped-task.ts`, is tagged with both:

```ts
/**
 * @inlinedFrom Steps::ClassMethods#new <source>/<version>/lib/steps.rb:12-14
 * @inlinedFrom Steps#initialize <source>/<version>/lib/steps.rb:3-6
 */
constructor() {}
```

The lint reports `Steps::ClassMethods#new names a module SteppedTask does not extend`. With `SteppedTask` as a class it reports nothing. It fails loudly, and no trails package has the shape.

Converged shape: `includerOf` returns ``mixinOrder: [{ kind: "include", names: [`::${fqn}`] }]``. The reviewer of trails#12108 tried it: the case reports nothing, and the `lint-inlined-from` and `compare-inlined-from` tests still pass.

## Acceptance criteria

- [ ] The reproduction reports nothing, with a test in `packages/parity/test/api-compare/lint-inlined-from.test.ts`.
- [ ] A `ClassMethods#new` tag of a module the includer does not reach is still reported.
- [ ] `parity api:inlined` and the constructor pairs of every trails package are unchanged.
