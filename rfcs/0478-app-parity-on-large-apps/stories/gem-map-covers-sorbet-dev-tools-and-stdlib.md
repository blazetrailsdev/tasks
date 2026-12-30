---
title: "The gem map covers Sorbet, Ruby development tools and the standard library"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: gems
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

`packages/app-parity/lib/gem-not-needed.json` lists what an app does not have to port. It
has `rubocop`, `brakeman`, `byebug` and `json`, and lacks others of the same kinds, which
then read as `no port`, lower the score, and rank in `plan gems`:

- **Sorbet:** `sorbet`, `sorbet-static`, `sorbet-runtime`, `sorbet-static-and-runtime`,
  `tapioca`, `spoom`, `rbi`, `rbs`, `yard-sorbet`. `plan gems` puts `sorbet-runtime` first
  in an app that uses it, since each signature is a call site. Sorbet is a non-goal of
  trails: TypeScript has native types.
- **Development tools:** the `rubocop-*` plugins, `yard`, `pry-*`, `better_errors`,
  `binding_of_caller`, `timecop`, `rspec` and `rspec-*` (Vitest), `guard`, `spring`.
- **Standard library:** `logger`, `uri`, `tsort`, `zlib`, `pp`, `bigdecimal`, `net-http`.
  `packages/ruby-compat/lib` has a module for each. `base64`, `benchmark` and `json` are
  listed already.

## Acceptance criteria

- [ ] Each gem named above has a row with a reason. For Sorbet it is that TypeScript has
      native types.
- [ ] A standard library row names `@blazetrails/ruby-compat` only after the module is
      checked to hold what the gem's README documents. A partial one says what is missing.
- [ ] A row may match a prefix (`rubocop-*`), so a new plugin needs no change. An exact
      name wins over a prefix.
- [ ] A gem that has a trails port keeps it, whatever prefix it matches.
- [ ] `plan gems` ranks none of them, and does not rank a gem that only they need.
