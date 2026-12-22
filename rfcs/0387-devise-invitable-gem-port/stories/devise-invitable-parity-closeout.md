---
title: "devise_invitable: parity close-out and permanent rows"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-tests
packages: ["devise-invitable"]
deps:
  [
    "devise-invitable-invitable-model-test",
    "devise-invitable-separate-invitations-and-models-tests",
    "devise-invitable-integration-and-functional-tests",
    "devise-invitable-generators",
  ]
deps-rfc: ["0273-devise-gem-port"]
est-loc: 100
priority: null
pr: trails#11727
claim: "2026-12-22T21:09:37Z"
assignee: "devise-invitable-parity-closeout"
blocked-by: null
closed-reason: null
---

## Context

Final story. Waits for the `0273-devise-gem-port` RFC to close so the parity
numbers are measured against a finished devise.

## Acceptance criteria

- [ ] `pnpm parity:api --package devise-invitable` and `parity:test` at 100%
      of the compared surface.
- [ ] Mongoid files, `migrator.rb` and the upgrade generators (Open question 2) recorded as permanent unported-files rows.
