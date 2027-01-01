---
title: "The private methods of responders nothing reads have their Ruby callers checked"
status: closed
updated: 2027-01-01
rfc: "0345-responders"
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
closed-reason: 'FALSIFIED: the story says Ruby has no caller for json_resource_errors. It has one: vendor/responders/v3.2.1/lib/action_controller/responder.rb:305 sends "#{format}_resource_errors". The port calls it the same way, at packages/responders/lib/action-controller/responder.ts:269-273. Run at trails 00ffb1e3a4: changing the value jsonResourceErrors returns made 3 tests fail, such as "using resource for post with json yields unprocessable entity on failure" in respond-with.test.ts. The dead-port gate still counts it because it does not read a name built by camelize over a template; that is a matter for the gate, not for responders.'
---

## Context

`pnpm parity:api:dead` (trails#11901) counts these as `unreadPrivate`: Ruby makes the method private and
no package's source reads, spells or builds its name, so the port is reached by nothing but tests.

| port                                                                                          | Ruby                                                              |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `Responder#jsonResourceErrors` (`packages/responders/lib/action-controller/responder.ts:277`) | `vendor/responders/v3.2.1/lib/action_controller/responder.rb:308` |

A search of the vendored Ruby source, tests aside, found no caller for it there either.

## Acceptance criteria

- Each row has its Ruby callers checked, `send` and names built at run time included. Where Ruby has a caller
  the port goes round, that caller calls the method, and its mark in `dead-port-mark.json` falls by one.
- A row Ruby's own source never calls either stays, as Rails has it. When only such rows are left, the
  story closes `PERMANENT:` with the caller or the lack of one named for each.
