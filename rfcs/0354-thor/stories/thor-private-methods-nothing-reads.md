---
title: "The private methods of thor nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0354-thor"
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

| port                                                                | Ruby                                       |
| ------------------------------------------------------------------- | ------------------------------------------ |
| `ClassMethods#findAndRefreshTask` (`packages/thor/lib/base.ts:715`) | `vendor/thor/v1.5.0/lib/thor/base.rb:718`  |
| `Group.selfTask` (`packages/thor/lib/group.ts:304`)                 | `vendor/thor/v1.5.0/lib/thor/group.rb:257` |
| `Thor.findTaskPossibilities` (`packages/thor/lib/thor.ts:683`)      | `vendor/thor/v1.5.0/lib/thor.rb:639`       |
| `Thor.subtaskHelp` (`packages/thor/lib/thor.ts:704`)                | `vendor/thor/v1.5.0/lib/thor.rb:647`       |

Each is an `alias_method` Thor keeps for apps written before `command` replaced `task`.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
