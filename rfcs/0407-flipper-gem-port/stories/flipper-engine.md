---
title: "flipper: port the Rails engine and TestHelp"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps:
  [
    "flipper-middleware",
    "flipper-instrumentation",
    "flipper-guard-adapters",
    "flipper-active-record-adapter",
  ]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 8. Precedent: `packages/devise/lib/trails.ts`. The Cloud branches
of the initializers land in `flipper-cloud-entry`. `test_help.rb`'s RSpec
branch has no trails counterpart; its ActiveSupport branch hooks
`ActiveSupport::TestCase`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/engine.rb` (158 lines)
- `lib/flipper/test_help.rb` (100 lines)

## Acceptance criteria

- [ ] Every file above ported.
- [ ] The environment variables and `config.flipper` options in
      `config.before_configuration` work under their Ruby names.
- [ ] Active Record models answer `flipperId()` and `flipperProperties()` once
      the engine loads.
- [ ] TestHelp resets features between tests.
