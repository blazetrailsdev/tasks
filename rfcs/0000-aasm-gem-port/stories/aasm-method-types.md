---
title: "AASMMethods: a type for the generated methods"
status: draft
updated: 2026-12-27
rfc: "0000-aasm-gem-port"
cluster: aasm-core
packages: ["aasm"]
deps: ["aasm-dsl-and-instance"]
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

TypeScript cannot see methods whose names come from the machine. RFC § 6 has the shape.
`packages/state-machines/lib/state-machine-methods.ts` is the precedent.

A `namespace` goes before a state (`isReviewApproved`) and after an event (`approveReview`,
`mayApproveReview`).

## Acceptance criteria

- [ ] `AASMMethods<{ state, event, namespace? }>` covers every generated instance method. A second type covers the scopes and `STATE_*` constants.
- [ ] A type test compares the type's keys with the methods a real machine defined, and fails if one is missing.
- [ ] `if (job.mayRun())` is a type error.
