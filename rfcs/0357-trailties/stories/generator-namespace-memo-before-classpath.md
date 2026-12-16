---
title: "Generator namespace() must not memoize before the Ruby path is seated"
status: draft
updated: 2026-12-16
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Base.namespace()` (`packages/trailties/lib/generators/base.ts`, the
`static override namespace` member) memoizes `_namespace` on first call. A
generator class's Ruby path is seated by its generated
`constants.*.generated.ts` through a lazy `defineConstants` thunk, which cannot
resolve while the class binding is still in TDZ, i.e. inside the class's own
`static {}` block. A `namespace()` call there (for example `this.hideBang()`,
the port of Rails' class-body `hide!`,
`vendor/rails/v8.1.4.1/railties/lib/rails/generators/erb/authentication/authentication_generator.rb:8`)
memoizes the namespace computed without the Ruby path (`authentication`
instead of `tse:authentication`). It then hides the wrong generator and breaks
invocation. trails#11499 worked around this by calling
`AuthenticationGenerator.hideBang()` after the class body.

## Acceptance criteria

- `namespace()` never memoizes a value computed before the class's Ruby path
  is resolvable. Either do not memo when the path lookup misses, or seat the
  path before static blocks run.
- `hideBang()` then moves back into the `static {}` block, where Rails' `hide!`
  sits, and `tse:authentication` is the only namespace hidden.
- A test covers a `namespace()` call from a static block.
