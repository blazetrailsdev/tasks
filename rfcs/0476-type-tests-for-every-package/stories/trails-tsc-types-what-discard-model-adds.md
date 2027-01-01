---
title: "trails-tsc-types-what-discard-model-adds"
status: in-progress
updated: 2027-01-01
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12175
claim: "2027-01-01T18:01:14Z"
assignee: "omit-then-keeps-the-members-of-an-association-proxy"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` types nothing for `include(this, Discard.Model)`, so a model declares by hand what
`discard` adds: the `interface Post extends Included<Model>` line, `static kept`, `static discarded`,
`static discardAll`, `static afterDiscard` and a `RelationScopes` entry for each scope
(`packages/discard/README.md:20-44`, `packages/discard/dx-tests/virtualized/discard.test-d.ts`).

In the gem the `included` block defines all of it: four scopes and the discard and undiscard callbacks
(`lib/discard/model.rb:12-23` of the `discard` gem). `packages/discard/lib/model.ts:60-80` ports the
block, but an app sees only its declarations, which do not hold the hook's body. `trails-tsc` reads
the hook of a concern only from source
(`packages/activerecord-cli/lib/type-virtualization/included-calls.ts`), and a package's
`trails.modelMacros` names class-method calls, not an `include`.

## Acceptance criteria

- A model that only calls `include(this, Discard.Model)` has the instance members, `kept`,
  `undiscarded`, `discarded` and `withDiscarded` on the class and its relations, the bulk class
  methods, `discardColumn` and the six callback macros.
- A member the model declares is left as it is.
- The README example and `dx-tests/virtualized/discard.test-d.ts` declare none of them.
