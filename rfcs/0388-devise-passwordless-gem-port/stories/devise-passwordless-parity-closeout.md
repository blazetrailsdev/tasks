---
title: "devise-passwordless: parity close-out and permanent rows"
status: in-progress
updated: 2026-12-22
rfc: "0388-devise-passwordless-gem-port"
cluster: passwordless-tests
packages: ["devise-passwordless"]
deps: ["devise-passwordless-system-specs", "devise-passwordless-install-generator"]
deps-rfc: ["0273-devise-gem-port"]
est-loc: 80
priority: null
pr: trails#11721
claim: "2026-12-22T16:35:31Z"
assignee: "devise-passwordless-f72a"
blocked-by: null
closed-reason: null
---

## Context

Final story; waits for the `0273-devise-gem-port` RFC to close.

## Acceptance criteria

- [ ] `parity:api` and `parity:test` at 100% for `devise-passwordless`.
- [ ] The `6.1` / `7.0` / `7.1` overlays recorded as permanent unported-files
      rows.
