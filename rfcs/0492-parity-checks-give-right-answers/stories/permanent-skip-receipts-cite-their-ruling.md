---
title: "permanent-skip-receipts-cite-their-ruling"
status: draft
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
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

`eslint/permanent-skip-needs-citation.mjs` reports a `PERMANENT-SKIP:` receipt in a package's `test/` that names no `CLAUDE.md` or `docs/` section and no `vendor/<source>/…:<line>`. It runs as a warning under `pnpm parity:lint:counts`, which holds each file to its count at the merge base, so the 177 receipts that lacked a citation when the rule landed are grandfathered and never forced to converge.

Each of those receipts says a test can never run, and a reader cannot check that claim without the ruling it rests on.

## Acceptance criteria

- [ ] Every `PERMANENT-SKIP:` in `packages/*/test` names the ruling (`CLAUDE.md`, a `docs/` section) or the upstream line (`vendor/<source>/…:<line>`) it rests on, read before it is cited.
- [ ] A receipt whose ruling does not exist is reclassified: the test is ported, or its blocker is named in a `BLOCKED:` receipt.
- [ ] The rule is an `error` in `eslint.config.mjs`, and its row in the count gate is deleted.

## Verification

```bash
pnpm exec eslint "packages/*/test/**/*.ts" | grep -c permanent-skip-needs-citation
```
