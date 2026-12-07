---
title: "Vendor responders 3.2.1 and create @blazetrails/responders, registered and parity-enrolled"
status: in-progress
updated: 2026-12-07
rfc: "0273-devise-gem-port"
cluster: devise-setup
packages: ["responders"]
deps: []
deps-rfc: []
est-loc: 260
priority: null
pr: trails#11246
claim: "2026-12-07T19:47:00Z"
assignee: "responders-package-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1. Same registration points as `devise-vendor-and-package-setup`.
`vendor/responders/v3.2.1/lib/responders.rb` (40 lines) is the autoload list; `lib/action_controller/*`
reopen ActionController and stay at their Rails paths.

## Acceptance criteria

- `vendor/sources.ts` gains `responders` at `ref: "v3.2.1"` covering
  `lib/responders` and `lib/action_controller`.
- `packages/responders`, published, depending on `@blazetrails/actionpack`
  and `@blazetrails/trailties`, with `lib/responders/version.rb` and
  `lib/responders.rb` ported.
- Enrolled in `parity:api` / `parity:test`; `test/test_helper.rb` and
  `test/support/models.rb` ported as test support.
