---
title: "parity api:extra allows the constructor paired with a module's includer"
status: in-progress
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12121
claim: "2026-12-31T16:07:56Z"
assignee: "extra-surface-allows-the-constructor-paired-with-a-module-includer"
blocked-by: null
closed-reason: null
---

## Context

trails#12108 pairs a constructor tagged `@inlinedFrom` with the module whose `included` hook includes the cited module (`moduleOfTaggedConstructor`, `packages/parity/lib/api-compare/inlined-bodies.ts`), and `parity api` then credits the module's `initialize`. `parity api:extra` (`packages/parity/lib/api-compare/extra-surface.ts`) still scores the same class and constructor as extra surface, so a port cannot take the credit without raising an extra-surface mark.

Reproduction, on the invented names of `parity-inlined-from-pairs-a-module-that-only-a-module-includes`: `Steps` defines `initialize`, `SteppedTask` includes it from its `included` hook, and `stepped-task.ts` supplies `Base`, whose constructor is tagged `@inlinedFrom Steps#initialize`. Measured in blazetrailsdev/sidekiq with the parity of trails main at `0a8e7500e3`:

| Form of `Base`                                                                            | `api`                                    | `api:extra`                                  |
| ----------------------------------------------------------------------------------------- | ---------------------------------------- | -------------------------------------------- |
| `(SteppedTask as { Base: unknown }).Base = class Base { … }`                              | credited                                 | `Base` and `constructor` are moved: total +2 |
| the same, with `@noRailsEquivalent PERMANENT` on the statement or on the class expression | credited                                 | the receipt is not read: total +2            |
| `/** @noRailsEquivalent PERMANENT */ export class Base { … }`                             | credited                                 | `constructor` is moved: total +1, allowed +1 |
| `class Base { … }`, not exported                                                          | not credited: the class is not extracted | total +0                                     |

The receipt is not read because `noRailsEquivalentReason` (`extract-ts-api.ts`) calls `ts.getJSDocTags` on the class expression, and nothing passes it the enclosing statement that `seatedClassExpression` matched.

`parity api` pairs the constructor with the including module, so it has a Ruby counterpart and is not extra. `Base` is the class that module's includer stands for.

## Acceptance criteria

- [ ] For the reproduction, `parity api:extra` counts neither the paired constructor nor its class in total or allowed, with a test on invented names.
- [ ] A `@noRailsEquivalent` receipt on an `Ns.Name = class Name { … }` statement is read, with a test.
- [ ] A tagged constructor that no recorded includer explains is still reported.
- [ ] No trails package's extra-surface mark grows.
