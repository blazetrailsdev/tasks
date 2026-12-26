---
title: "The private methods of tzinfo nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0361-tzinfo"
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

## Context

`pnpm parity:api:dead` (trails#11901) counts these as `unreadPrivate`: Ruby makes the method private and
no package's source reads, spells or builds its name, so the port is reached by nothing but tests.

| port                                                                                       | Ruby                                                                     |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `ClassMethods#country` (`packages/tzinfo/lib/format1/country-index-definition.ts:23`)      | `vendor/tzinfo/v2.0.6/lib/tzinfo/format1/country_index_definition.rb:42` |
| `ClassMethods#countryIndex` (`packages/tzinfo/lib/format2/country-index-definition.ts:18`) | `vendor/tzinfo/v2.0.6/lib/tzinfo/format2/country_index_definition.rb:38` |

Both are the DSL a TZInfo::Data index file calls.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
