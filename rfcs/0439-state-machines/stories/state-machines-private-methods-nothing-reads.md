---
title: "The private methods of state-machines nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0439-state-machines"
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

| port                                                                                       | Ruby                                                                  |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `InstanceMethods#initializeStateMachines` (`packages/state-machines/lib/extensions.ts:59`) | `vendor/state-machines/v0.306.0/lib/state_machines/extensions.rb:168` |

A search of the vendored Ruby source, tests aside, found no caller for it there either.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
