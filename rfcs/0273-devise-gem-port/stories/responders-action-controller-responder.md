---
title: "responders: port ActionController::Responder"
status: in-progress
updated: 2026-12-08
rfc: "0273-devise-gem-port"
cluster: responders
packages: ["responders"]
deps: [responders-package-setup]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11267
claim: "2026-12-08T19:58:03Z"
assignee: "devise-module-config-and-orm"
blocked-by: null
closed-reason: null
---

## Context

`vendor/responders/v3.2.1/lib/action_controller/responder.rb` (330 lines): `Responder.call`,
`#respond`, `to_html`, `to_js`, `to_format`, `navigation_behavior`,
`api_behavior`, `resource_location`, `default_render`,
`display`, `has_errors?`, `json_resource_errors`, `response_overridden?`.
Error and redirect statuses come from `error_status` / `redirect_status`
class attributes.

## Acceptance criteria

- File ported at `lib/action-controller/responder.ts` (convention path),
  every method under its Rails name; `has_errors?` as `hasErrors`.
- `parity:api` reports `responder.rb` at 100%. Its tests land with
  `responders-respond-with-test`.
