---
title: "activesupport: Cache.lookup_store passes **options through keywordSplat"
status: draft
updated: 2026-12-07
rfc: "0299-activesupport"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails PR 8484 added `keywordSplat` to ruby-compat (`packages/ruby-compat/lib/keyword-splat.ts`), the
argument list a `**keyword_hash` splat contributes to a call (`vendor/ruby/v3.3.11/vm_args.c:435`
`ignore_keyword_hash_p`): nothing for an empty hash, the hash otherwise.

`ActiveSupport::Cache.lookup_store` is `retrieve_store_class(store).new(*parameters, **options)`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/cache.rb:90-91`). trails open-codes the splat
as a ternary, which is an invented `if` arm on the pair:

- `packages/activesupport/lib/cache.ts:20-23` —
  `...(Object.keys(options as object).length === 0 ? [] : [options])`

Converged shape: `new (retrieveStoreClass(store))(...parameters, ...keywordSplat(options))`.

Sweep for other open-coded spellings of the same rule while here
(`git grep -nE "length (===|>) 0 \? \[" -- packages`).
`migration/command-recorder.ts#invertDropTable`'s `if (Object.keys(options).length > 0)` is NOT one:
Rails writes that guard itself (`migration/command_recorder.rb:229`, `args << options unless options.empty?`).

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- Two open-coded splats are left: `packages/activesupport/lib/cache.ts:40` and `packages/activerecord/lib/type/adapter-specific-registry.ts:146`.

## Acceptance criteria

- [ ] `lookupStore` passes its options through `keywordSplat`, with no ternary.
- [ ] `adapter-specific-registry.ts:146` does the same, or is listed in the PR body with its Rails line.
