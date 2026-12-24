---
title: "parity: score or receipt the trailties definitions global skipGroups drop"
status: in-progress
updated: 2026-12-24
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11814
claim: "2026-12-24T15:44:34Z"
assignee: "global-skip-groups-score-or-receipt-trailties-definitions"
blocked-by: null
closed-reason: null
---

## Context

RFC 0248's README ("What \"100%\" means") says every trailties scoped **and global** skip reason starts with `PERMANENT:`. trails#11799's gate (`unreceiptedExclusions`, `packages/parity/lib/test-compare/package-ratchet.ts`) checks scoped skips, unported rows, arity overrides and skipped classes, but not global `skipGroups`.

`parity:api` reports 25 trailties definitions under `globalSkip`. Two groups in `packages/parity/lib/ruby-conventions.ts` (`RUBY_SKIP_GROUPS`) match trailties names and have no `PERMANENT:` reason:

- `:83-87` `method_missing`, `respond_to_missing?`, `respond_to?` ("Decided per class"). Rails defines them at `railties/lib/rails/railtie.rb:215,223`, `application/configuration.rb:625,637`, `configuration.rb:143`, `engine/lazy_route_set.rb:51,64,144,152`, `application/dummy_config.rb:12`, `generators/rails/app/app_generator.rb:25`.
- `:90-91` `extended`, `included`, `inherited`, `append_features`, `prepend_features`. Rails defines them at `railties/lib/rails/railtie.rb:197`, `engine.rb:360`, `application.rb:69`, `command/base.rb:57`, `initializable.rb:7`, `generators/base.rb:242`, `generators/model_helpers.rb:21`, `generators/resource_helpers.rb:11`.

All Rails paths are under `vendor/rails/v8.1.4.1/`. Every package shares both groups, so a global skip hides these definitions everywhere.

## Converged shape

Each trailties definition above is scored against its trails port (the `inherited` / `included` hook body, the Proxy or typed forwarders of a `method_missing`), as `protocolDefinitionNames` already scores other protocol names per definition. A name leaves the global skip once its definitions are scored. Only a definition with no JS form, under a section already ratified in `docs/porting/` or a package `CLAUDE.md`, stays skipped, as a scoped row with a `PERMANENT:` reason citing that section.

## Acceptance criteria

- [ ] No trailties definition is dropped by a global skip group whose reason has no `PERMANENT:`.
- [ ] Converged definitions are scored; none is receipted only to pass the gate.
- [ ] `unreceiptedExclusions` checks global `skipGroups`, with a unit test, and `packages/trailties/CLAUDE.md` no longer lists them as unchecked.
- [ ] `pnpm parity:test:ratchet --package trailties` passes, and no other package's `parity:api` figure drops without a filed story.
