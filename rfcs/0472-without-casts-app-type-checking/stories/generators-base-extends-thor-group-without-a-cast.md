---
title: "trailties: Rails::Generators::Base extends Thor::Group without a cast or a hand-written static list"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12113
claim: "2026-12-31T11:59:51Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

Rails writes `class Base < Thor::Group` with `include Thor::Actions`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/base.rb:17`). trails casts
`Group` to a hand-written constructor type intersected with a hand-written
`GroupStatics` (`packages/trailties/lib/generators/base.ts:61` and the
`export abstract class Base extends (Group as unknown as …)` below it).

trails#12083 typed the class macros on `Thor` and `Group`, so most of
`GroupStatics` restates what `Group` declares. That PR's body says the list must
stay because TypeScript refuses `super.classOption(…)` on a declared field
(TS2855). That is wrong: TS2855 came from a mapped type (`Omit<typeof Group, …>`)
in the base expression. A class that extends `Group` directly and calls
`super.classOption(name, options)` compiles.

With `extends Group` in place of the cast, `packages/trailties` reports six
errors, all in `generators/base.ts`:

- `options: GeneratorOptions` is not assignable to `Group`'s
  `ThorOptions<Record<string, unknown>>` (TS2430, TS2416).
- `addRuntimeOptionsBang`, which `include(this, ThorActions.Actions)` adds, is not
  declared (TS2339).
- one `override` modifier names a member `Group` does not declare (TS4113).
- `typeof Base` is not a `GroupClass` for two calls (TS2684). Its static `desc`
  returns a `Promise`; `Group.desc` returns a string.

## Acceptance criteria

- `Base` is declared `extends Group`, with no cast and no `GroupStatics`. What
  `Thor::Actions` adds is declared as members that come from `Thor::Actions`.
- A generator still narrows `options`, and still defines `error` or `isNo` as a
  method (`packages/trailties/dx-tests/generators-base.test-d.ts` passes).
- `super.classOption`, `super.namespace` and `super.prepareForInvocation` compile
  in `Base`. There is no run-time change.
