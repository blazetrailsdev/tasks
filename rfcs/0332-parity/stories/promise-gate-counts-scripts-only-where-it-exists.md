---
title: "The promise gate counts scripts only in a repository that has one"
status: draft
updated: 2026-12-27
rfc: "0332-parity"
cluster: gate
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/promise-count.ts:124` (`allPackages`) always adds a `scripts` unit, which is trails' own `scripts/` directory. In a repository that is one gem, `parity promises --all` prints `promise-count gate: OK (2 package(s))` for its one package, whether or not it has a `scripts/` with TypeScript in it.

Reproduction: run `parity promises --all` in a one-gem repository such as `packages/parity/test/fixtures/one-gem/`, with no `scripts/` directory. Found in RFC 0409.

## Acceptance criteria

- [ ] `scripts` is counted only when the repository has a TypeScript file under it.
- [ ] A one-gem repository with none reports one package, with a test. Trails still counts `scripts`.
