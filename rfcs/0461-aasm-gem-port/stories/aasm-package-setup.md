---
title: "Create @blazetrails/aasm with its configuration, errors and DSL helper"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-setup
packages: ["aasm"]
deps: ["aasm-vendor-source"]
deps-rfc: []
est-loc: 240
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-package-setup"
blocked-by: null
closed-reason: null
---

## Context

The package, and the files that need no state machine. It depends only on `ruby-compat`
(RFC § 1). `DslHelper::Proxy` answers its listed option names and forwards anything else to the
event or transition, so it gets a row in `docs/method-missing-definers.md`.

Two things need a parity setting:

- `lib/aasm.rb` and `lib/aasm/aasm.rb` would both become `lib/aasm.ts`. The first is only a
  list of requires, so it becomes the package's entry file.
- `may_run?` should be `mayRun`. `ALREADY_PREDICATE_PREFIXES`
  (`packages/app-parity/lib/conventions.ts:158`) has `can` and `should` but not `may`, so the
  gate would ask for `isMayRun`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/lib/`:

- `aasm.rb` (21 lines)

`vendor/aasm/v6.0.0/lib/aasm/`:

- `version.rb` (3 lines)
- `errors.rb` (17 lines)
- `configuration.rb` (21 lines)
- `dsl_helper.rb` (26 lines)

## Acceptance criteria

- [ ] `packages/aasm` exists, is published and parity-enrolled, and depends only on `@blazetrails/ruby-compat`, and on `@blazetrails/date` for the `Time.now` that `timestamps` writes (`base.rb:282`).
- [ ] `compareApi` and `compareTests` are on, and `pnpm guards` is green.
- [ ] The files in RFC § Non-goals are `PERMANENT` `unportedFiles` rows, each with its reason, and their specs are not counted as missing.
- [ ] `may` is in `ALREADY_PREDICATE_PREFIXES`, and no other package's parity result changes.
