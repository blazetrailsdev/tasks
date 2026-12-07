---
title: "responders: port Responders::FlashResponder and its test"
status: ready
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: responders
packages: ["responders"]
deps: [responders-action-controller-responder]
deps-rfc: []
est-loc: 520
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/responders/v3.2.1/lib/responders/flash_responder.rb` (197 lines; i18n lookup of
`flash.actions.*` with interpolation options) and
`test/responders/flash_responder_test.rb` (275).

## Acceptance criteria

- Ported, i18n lookups through `@blazetrails/i18n`; test file passes.
- `packages/responders/lib/responders.ts` registers the `responders.flash_responder`
  initializer (`vendor/responders/v3.2.1/lib/responders.rb:29-34`) on its `Trailtie`, and drops
  its `@missingRailsCall initializer` receipt. The initializer also seats
  `ActionController::Responder.error_status` / `redirect_status`, so this lands after
  `responders-action-controller-responder`.
