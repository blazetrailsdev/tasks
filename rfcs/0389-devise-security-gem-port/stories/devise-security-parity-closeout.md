---
title: "devise-security: parity close-out and permanent rows"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-tests
packages: ["devise-security"]
deps:
  [
    "devise-security-controller-and-integration-tests",
    "devise-security-install-generator",
    "devise-security-password-complexity-and-secure-validatable",
  ]
deps-rfc: ["0273-devise-gem-port"]
est-loc: 80
priority: null
pr: trails#11715
claim: "2026-12-22T17:39:44Z"
assignee: "devise-security-parity-closeout"
blocked-by: null
closed-reason: null
---

## Context

Final story; waits for the `0273-devise-gem-port` RFC to close.

## Acceptance criteria

- [ ] `parity:api` and `parity:test` at 100% for `devise-security`.
- [ ] Mongoid files recorded as permanent unported-files rows, and the
      skipped `:session_non_transferable` registration recorded (RFC Open
      question 3).
