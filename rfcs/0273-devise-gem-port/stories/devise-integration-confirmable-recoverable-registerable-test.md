---
title: "devise: port the confirmable, recoverable and registerable integration tests"
status: draft
updated: 2026-12-03
rfc: "0273-devise-gem-port"
cluster: devise-tests
packages: ["devise"]
deps: [devise-integration-authenticatable-test, devise-mailer]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/integration/{confirmable (385), recoverable (375), registerable (399)}_test.rb`.

## Acceptance criteria

- All three files ported and passing; file a follow-up story for any file
  that does not fit.
