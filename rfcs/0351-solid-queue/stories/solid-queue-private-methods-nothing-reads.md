---
title: "The private methods of solid-queue nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0351-solid-queue"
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

| port                                                                             | Ruby                                                             |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `Configuration#isOnlyDispatch` (`packages/solid-queue/lib/configuration.ts:276`) | `vendor/solid_queue/v1.7.2/lib/solid_queue/configuration.rb:177` |

A search of the vendored Ruby source, tests aside, found no caller for it there either.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
