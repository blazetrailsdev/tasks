---
title: "devise-passwordless: parity close-out and permanent rows"
status: draft
updated: 2026-12-16
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-tests
packages: ["devise-passwordless"]
deps: ["devise-passwordless-system-specs", "devise-passwordless-install-generator"]
deps-rfc: ["0273-devise-gem-port"]
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Final story; waits for the `0273-devise-gem-port` RFC to close.

## Acceptance criteria

- [ ] `parity:api` and `parity:test` at 100% for `devise-passwordless`.
- [ ] The `6.1` / `7.0` / `7.1` overlays recorded as permanent unported-files
      rows.
