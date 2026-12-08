---
title: "responders: port ActionController::RespondWith (respond_with, respond_to class macro)"
status: in-progress
updated: 2026-12-08
rfc: "0273-devise-gem-port"
cluster: responders
packages: ["responders", "actionpack"]
deps: [responders-action-controller-responder]
deps-rfc: []
est-loc: 380
priority: null
pr: trails#11267
claim: "2026-12-08T20:16:58Z"
assignee: "devise-module-config-and-orm"
blocked-by: null
closed-reason: null
---

## Context

`vendor/responders/v3.2.1/lib/action_controller/respond_with.rb` (261 lines): class-level
`respond_to` / `clear_respond_to`, `respond_with`,
`verify_requested_format!`, `retrieve_collector_from_mimes`. Included into
`ActionController::Base` on load. actionpack's `MimeResponds#respond_to`
(the instance method) already exists and must not be shadowed.

## Acceptance criteria

- Module ported and included into `ActionController::Base` when
  `@blazetrails/responders` loads (an `include()`, no carrier).
- `test/action_controller/respond_with_api_test.rb` and
  `verify_requested_format_test.rb` ported and passing.
- The include is `responders.rb:38-40`'s `ActiveSupport.on_load(:action_controller)` block, in
  `packages/responders/lib/responders.ts`.
