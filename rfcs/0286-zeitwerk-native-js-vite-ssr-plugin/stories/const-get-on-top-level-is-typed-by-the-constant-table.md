---
title: 'constGet(TopLevel, "Post") is typed by ConstantTable'
status: in-progress
updated: 2026-12-10
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: typed-index
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11318
claim: "2026-12-10T01:06:59Z"
assignee: "const-get-on-top-level-is-typed-by-the-constant-table"
blocked-by: null
closed-reason: null
---

## Context

`constGet(mod: object, name: string): unknown`
(`packages/ruby-compat/lib/variable.ts:356`) is the port of `rb_mod_const_get`
(`vendor/ruby/v3.3.11/object.c:2423`). `constantize` and `safeConstantize`
have an overload keyed by `ConstantTable`
(`packages/activesupport/lib/inflector.ts:188-196`); `constGet` does not, so
`constGet(TopLevel, "Post")` is `unknown` although `constantize("Post")` is
typed. `ConstantTable` is the interface an application's
`constants.generated.d.ts` augments (`packages/ruby-compat/lib/classpath.ts:284`,
`packages/zeitwerk/lib/loader/manifest.ts:163-166`).

This story depends on nothing else in the RFC.

## Acceptance criteria

- [ ] `constGet` gains an overload: receiver `typeof TopLevel`, name a literal
      key of `ConstantTable`, result `ConstantTable[K]`. A `::`-prefixed
      literal on any receiver resolves the same way.
- [ ] Every other call answers `unknown`, as now: a non-literal name, and a
      nested receiver such as `constGet(Admin, "User")`, since the table is
      keyed by full cpath.
- [ ] A type test covers the four cases against a fixture augmentation.
- [ ] No runtime change. `pnpm parity:api:params` and full-tree
      `pnpm lint --fix` are run, and any cast the new overload makes
      redundant is removed in the same PR.
