---
title: "devise, responders, orm-adapter: close out at 100% parity"
status: draft
updated: 2026-12-02
rfc: "0273-devise-gem-port"
cluster: devise-setup
packages: ["devise", "responders", "orm-adapter"]
deps:
  [
    devise-integration-remaining-tests,
    devise-integration-confirmable-recoverable-registerable-test,
    devise-generators,
    devise-omniauth,
    orm-adapter-active-record-adapter,
    responders-respond-with-test,
    responders-flash-responder,
    responders-http-cache-collection-controller-method,
    responders-generators,
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Verification. Last story of the RFC.

## Acceptance criteria

- `pnpm parity:api` and `parity:test` at 100% for all three packages, less
  only rows the operator ruled permanent (Open questions 2 and 3), recorded as
  permanent unported-files rows.
- Any residual gap filed as a story against this RFC before closing.
