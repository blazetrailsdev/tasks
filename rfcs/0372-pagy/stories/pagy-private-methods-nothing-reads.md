---
title: "The private methods of pagy nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0372-pagy"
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

| port                                                                 | Ruby                                    |
| -------------------------------------------------------------------- | --------------------------------------- |
| `Keyset#isKeyset` (`packages/pagy/lib/classes/keyset/keyset.ts:145`) | `vendor/pagy/43.8.9/gem/lib/pagy.rb:51` |
| `Offset#isOffset` (`packages/pagy/lib/classes/offset/offset.ts:93`)  | `vendor/pagy/43.8.9/gem/lib/pagy.rb:47` |
| `Pagy#isOffset` (`packages/pagy/lib/pagy.ts:194`)                    | `vendor/pagy/43.8.9/gem/lib/pagy.rb:47` |
| `Pagy#isSearch` (`packages/pagy/lib/pagy.ts:209`)                    | `vendor/pagy/43.8.9/gem/lib/pagy.rb:50` |
| `Pagy#isKeyset` (`packages/pagy/lib/pagy.ts:214`)                    | `vendor/pagy/43.8.9/gem/lib/pagy.rb:51` |

The predicates are for an app or a view to call.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
