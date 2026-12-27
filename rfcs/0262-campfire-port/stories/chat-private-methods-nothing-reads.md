---
title: "The private methods of chat nothing reads have their Ruby callers checked"
status: closed
updated: 2026-12-26
rfc: "0262-campfire-port"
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
closed-reason: "PERMANENT: the only row, MessagesHelper#messageAuthorTitle, mirrors a private method Ruby never calls either. A grep of all of vendor/campfire/v1.5.13 (app, lib, config, views, tests) for author_title finds only its definition, app/helpers/messages_helper.rb:133. The app's dynamic dispatch cannot reach it: message/pagination.rb:10 public_send targets a relation, push/subscription.rb:19 method() names resolved_endpoint_ip, and sentry.rb:15 send names :public. The port stays as Rails has it, and unreadPrivate stays 1 in examples/chat/parity/dead-port-mark.json. Checked at trails ffea278422."
---

## Context

`pnpm parity:api:dead` (trails#11901) counts these as `unreadPrivate`: Ruby makes the method private and
no package's source reads, spells or builds its name, so the port is reached by nothing but tests.

| port                                                                                     | Ruby                                                         |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `MessagesHelper#messageAuthorTitle` (`examples/chat/app/helpers/messages-helper.ts:251`) | `vendor/campfire/v1.5.13/app/helpers/messages_helper.rb:133` |

A search of the vendored Ruby source, tests aside, found no caller for it there either.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
