---
title: "Export a free difference (Array#-) from ruby-compat/array"
status: draft
updated: 2026-12-21
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

# Export a free `difference` (Array#-) from ruby-compat/array

## Context

Ruby's `Array#-` (`vendor/ruby/v3.3.11/array.c:5384` `rb_ary_diff`, over
`rb_ary_difference_multi` `:5430`) exists in ruby-compat only as an entry in
`ARRAY_METHOD_TABLE` (`packages/ruby-compat/lib/array.ts:1884`). Ports that
need it cast the table entry into a local alias:
`packages/dotenv/lib/diff.ts:8` (for `vendor/dotenv/v3.2.0/lib/dotenv/diff.rb:24,29,34`)
and `packages/actioncable/lib/connection/tagged-logger-proxy.ts:44`. That cast
alias is a layer of indirection Ruby doesn't have, which PR trails#11646's review flagged.

## Acceptance criteria

- [ ] `packages/ruby-compat/lib/array.ts` exports a typed
      `difference<T>(ary: readonly T[], ...others: readonly T[][]): T[]` with
      `rb_ary_diff`'s `eql?` semantics. The `ARRAY_METHOD_TABLE.difference`
      entry delegates to it.
- [ ] `dotenv/lib/diff.ts` and `actioncable/lib/connection/tagged-logger-proxy.ts`
      call it directly, with no cast alias.
- [ ] `pnpm parity:changed --full` is green.
