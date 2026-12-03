---
title: "responders: port ActionController::Responder"
status: draft
updated: 2026-12-02
rfc: "0000-devise-gem-port"
cluster: responders
packages: ["responders"]
deps: [responders-package-setup]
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
