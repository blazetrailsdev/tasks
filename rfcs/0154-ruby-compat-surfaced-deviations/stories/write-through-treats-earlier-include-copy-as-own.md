---
title: "write-through-treats-earlier-include-copy-as-own"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat"]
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

`rbModDefineMethod` (`packages/ruby-compat/lib/method-cache.ts`) writes a
member defined on a reopenable module through to that module's live
includers through `_writeThroughIncluders`, which `prepend()` into a
reopenable class module also uses (`_prependIntoIncluders`,
`packages/ruby-compat/lib/include.ts`).

The walk treats a member that an earlier include copied onto the includer as
the includer's own. Given `include(V, E); include(V, H)`, where `E` defines
`w` and the reopenable `H` does not, then `rbModDefineMethod(H, "w", ...)`, or
a `prepend(H, O)` whose `O` adds `w`, leaves `new V().w` answering `E`'s. In
Ruby, `H` sits nearer `V` than `E` in the ancestry, so `V#w` answers `H`'s
(`rb_include_module`, `vendor/ruby/v3.3.11/class.c:1179-1215`; the prepend
walk at `:1443-1470`). `includedNearer` only consults the include order of a
member some other reopenable module wrote through (`writeThroughCopies`), not
one a plain `include()` copied (`includedKeys` / `includedModulesKey`).

Found in review of trails#11231.

## Acceptance criteria

- With `include(V, E); include(V, H)`, both `rbModDefineMethod(H, "w", ...)`
  and a `prepend(H, O)` adding `w` make `new V().w` answer `H`'s member.
- A member `V` defines itself still outranks `H`'s, and a module included
  into `V` after `H` still outranks it.
- Tests for both arms in `packages/ruby-compat/test/include.test.ts`.
