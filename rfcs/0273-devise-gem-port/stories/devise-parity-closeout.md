---
title: "devise, responders, orm-adapter: close out at 100% parity"
status: done
updated: 2026-12-20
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
pr: trails#11641
claim: "2026-12-20T21:16:21Z"
assignee: "devise-omniauth"
blocked-by: null
closed-reason: null
---

## Context

RFC § Verification. Last story of the RFC.

## Acceptance criteria

- `pnpm parity:api` and `parity:test` at 100% for all three packages, less
  the Mongoid / MongoMapper / DataMapper rows ruled permanent (Open question
  2), recorded as permanent unported-files rows, and the OmniAuth files left
  to the blocked `devise-omniauth` story (Open question 3).
- Any residual gap filed as a story against this RFC before closing.
