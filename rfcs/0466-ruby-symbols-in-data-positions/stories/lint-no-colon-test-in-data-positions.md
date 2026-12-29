---
title: "Lint: a data-position file cannot test for a leading colon"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: rule-and-tooling
packages: ["ruby-compat"]
deps: ["shared-dispatchers-stop-reading-the-colon", "audit-remaining-colon-tests-for-request-data"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12000
claim: "2026-12-28T16:08:00Z"
assignee: "lint-no-colon-test-in-data-positions"
blocked-by: null
closed-reason: null
---

## Context

The same fault was fixed twice at one call site (trails#7085, trails#11416) and came back elsewhere,
because nothing stops a new port from calling `isSymbol` on data. The rule needs a gate.

## Acceptance criteria

- [ ] A rule reports `isSymbol`, `symbolToS`, `startsWith(":")` and `/^:/` in the files this RFC converted.
- [ ] The file list only grows, and the rule has a test for each reported form.
- [ ] The rule reports nothing on `main` when it lands, with no disable comments.
