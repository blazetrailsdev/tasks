---
title: "The private methods of pundit nothing reads have their Ruby callers checked"
status: draft
updated: 2026-12-26
rfc: "0421-pundit"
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

| port                                                                            | Ruby                                                   |
| ------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `Authorization#skipAuthorization` (`packages/pundit/lib/authorization.ts:102`)  | `vendor/pundit/v2.5.2/lib/pundit/authorization.rb:103` |
| `Authorization#verifyAuthorized` (`packages/pundit/lib/authorization.ts:110`)   | `vendor/pundit/v2.5.2/lib/pundit/authorization.rb:126` |
| `Authorization#skipPolicyScope` (`packages/pundit/lib/authorization.ts:137`)    | `vendor/pundit/v2.5.2/lib/pundit/authorization.rb:174` |
| `Authorization#verifyPolicyScoped` (`packages/pundit/lib/authorization.ts:145`) | `vendor/pundit/v2.5.2/lib/pundit/authorization.rb:198` |

The methods are `protected` in Ruby and are for an app's controller to call.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
