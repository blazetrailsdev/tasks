---
title: "scaffold imports SimpleDelegator and Logger::Formatter from ruby-compat"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

`trails-parity scaffold` declares two superclasses as `any` with the note "has no known port",
and `@blazetrails/ruby-compat` has both:

- `class Ownership < SimpleDelegator`: `packages/ruby-compat/lib/delegate.ts:372`
- `class AppFormatter < Logger::Formatter`: `packages/ruby-compat/lib/logger/formatter.ts:12`

## Acceptance criteria

- [ ] A class that descends from `SimpleDelegator`, `Delegator`, `Logger` or `Logger::Formatter`
      imports it from ruby-compat.
- [ ] Other standard library classes that an app commonly inherits are checked against
      ruby-compat's exports, and the list is in the PR.
- [ ] The scaffolded files type-check.
