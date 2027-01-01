---
title: "ruby-compat: AsyncEnumerable answers every member Enumerable does, and isAny reads each"
status: draft
updated: 2027-01-01
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "activerecord"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12151 (`stdlib-mixin-surface-reads-async-enumerable`).

`AsyncEnumerable` (`packages/ruby-compat/lib/enumerable.ts:1548`) ports
`Enumerable` (`vendor/ruby/v3.3.11/enum.c:5047` `Init_Enumerable`) for a class
whose `each` awaits. It has only `toA`, `sum`, `map`, `isAny`, `first`,
`reverseEach` and the async iterator. The sync `Enumerable` (`:1362`) also has
`count`, `find`, `findAll` / `select`, `grep`, `groupBy`, `partition`, `tally`,
`reject`, `filterMap`, `drop`, `take`, `takeWhile`, `eachSlice`, `sortBy`,
`isAll`, `isOne`, `isNone`, `isInclude` and `toH`.

`ActiveRecord::Batches::BatchEnumerator` is the one includer in trails
(`packages/activerecord/lib/relation/batches/batch-enumerator.ts:135`; Rails
`include Enumerable`,
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/batches/batch_enumerator.rb:6`,
over `each`, `:108`). So `in_batches.count`, `.select` and `.partition` have no
answer there. The stdlib mixin report
(`packages/parity/lib/api-compare/stdlib-mixin-surface.ts`) accepts
`AsyncEnumerable` for `Enumerable`, so it does not show this gap.

`AsyncEnumerable.isAny` (`:1595`) is also wrong on an includer: it is typed
`this: T[]` and runs `for (const i of this)`, so it throws
`TypeError: this is not iterable` instead of using `each` (`enum_any`,
`enum.c:1861`). Its only caller passes an Array
(`packages/rake/lib/file-task.ts:35`). It has no blockless or pattern arm.

Mixing in the sync `Enumerable` instead is not enough. Measured on a class whose
`each` awaits:

| Call                       | `AsyncEnumerable` | `Enumerable`                                   |
| -------------------------- | ----------------- | ---------------------------------------------- |
| `isAny((i) => i > 2)`      | throws            | `true`                                         |
| `count()`, `partition(fn)` | not a function    | right                                          |
| `isAny(async () => false)` | throws            | `true`, which is wrong                         |
| `sum(async (i) => i)`      | right             | throws "Promise can't be coerced into Integer" |
| `map(async (i) => i)`      | right             | an array of promises                           |

The sync members answer a promise where `each` does, but do not await the block.
`BatchEnumerator#deleteAll`, `updateAll`, `touchAll` and `destroyAll` are `sum`
with an async block. A member that takes no block can be taken from
`Enumerable.prototype`, as `first` is (`:1603`); one that takes a block has to
await it.

## Acceptance criteria

- [ ] `AsyncEnumerable` answers every member the sync `Enumerable` has. A member with a block awaits it before the next element; one without is taken from `Enumerable.prototype` where that gives the right result.
- [ ] `AsyncEnumerable.isAny` reads an includer through `each`, still reads an Array directly, and has `enum_any`'s blockless and pattern arms.
- [ ] Tests in `packages/ruby-compat/test/enumerable.trails.test.ts` run each new member on a class whose `each` awaits, with an async block where it takes one.
- [ ] `BatchEnumerator`'s merged interface declares the members it now answers.
- [ ] The `STDLIB_MIXINS` JSDoc in `packages/parity/lib/api-compare/stdlib-mixin-surface.ts` no longer calls `AsyncEnumerable` a partial port.
