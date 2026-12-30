---
title: "flipper: port SetupEnv and Memoizer"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-app
packages: ["flipper"]
deps: ["flipper-entry-and-dsl-specs", "flipper-sync-adapter", "flipper-cache-adapters"]
deps-rfc: []
est-loc: 590
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 4. Memoizing is per Thread, and rackup's Node handler runs each
request on its own pool Thread and clears its thread locals.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/middleware/memoizer.rb` (97 lines)
- `lib/flipper/middleware/setup_env.rb` (55 lines)
- `spec/flipper/middleware/setup_env_spec.rb` (94 lines, 5 examples)
- `spec/flipper/middleware/memoizer_spec.rb` (551 lines, 42 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `memoize = false` runs after the awaited app call, and when it rejects.
- [ ] A trails test serves two overlapping requests through `Rackup::Handler`
      and shows that neither sees the other's memoized values nor the "running
      twice" warning.
