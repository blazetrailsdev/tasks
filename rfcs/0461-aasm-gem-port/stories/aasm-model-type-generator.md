---
title: "trails-tsc writes the AASM types for a model"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-activerecord
packages: ["activerecord-cli", "aasm"]
deps: ["aasm-method-types", "aasm-activerecord-persistence"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-model-type-generator"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` already reads `enum`, `scope` and `stateMachine` calls in a static block and
declares what they generate (`packages/activerecord-cli/lib/type-virtualization/walker.ts`,
`synthesize.ts`). This adds `aasm`, so a model does not write the `AASMMethods` line by hand
(RFC § 6).

## Acceptance criteria

- [ ] State and event names are read from string literals inside the `aasm` block, with the machine's `namespace`, and the model gets the same members as the hand-written line.
- [ ] A name that is not a literal is skipped, and the model can still add the line itself.
- [ ] A model with its own `AASMMethods` line gets no duplicate.
- [ ] `if (job.mayRun())` and `if (!job.mayRun())` are both reported.
