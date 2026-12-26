---
title: "parity-changed-works-when-the-base-commit-has-no-parity-config"
status: draft
updated: 2026-12-26
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while setting parity up in a new repository (RFC 0409). `parity changed`, which the pre-push hook runs, checks the merge base out into a temporary tree and measures it. In a repository's first pull request the base has no `parity.config.ts`, so the `assertions` gate fails with `no parity.config.ts found at or above /tmp/parity-base-…`. The first push that adds parity to a repository can therefore never pass its own hook.

A gate with no base to compare against has a well-defined answer: every mark starts from nothing, so the committed values are the starting ones.

## Acceptance criteria

- [ ] In a repository whose base commit has no parity config, `parity changed` compares against an empty baseline and says so in one line; it does not fail for that reason.
- [ ] A base that has a config but cannot be measured still fails.
- [ ] A test runs the command in a fixture repository whose first commit has no config.
- [ ] The README section on using parity in another repository describes the first commit.
