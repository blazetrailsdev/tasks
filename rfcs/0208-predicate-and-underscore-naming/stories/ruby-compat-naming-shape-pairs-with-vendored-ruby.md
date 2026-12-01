---
title: "ruby-compat-naming-shape-pairs-with-vendored-ruby"
status: done
updated: 2026-12-01
rfc: "0208-predicate-and-underscore-naming"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 1
pr: trails#10962
claim: "2026-12-01T14:27:10Z"
assignee: "ruby-compat-naming-shape-pairs-with-vendored-ruby"
blocked-by: null
closed-reason: null
---

## Context

`ruby-compat` joined the `parity:api:naming-shape` gate's `ENROLLED` list
(`scripts/api-compare/lint-naming-shape.ts`) with its debt frozen at the
merge-base, not at 0. `pnpm parity:api:naming-shape --list ruby-compat`
reports 47 `invented` rows (2026-12-01), after
`naming-shape-invented-internal-needs-receipt` started counting bare-`@internal`
invented names.

Almost every row has a real Ruby counterpart that the labeller cannot see:
`rails-api.json` has no `ruby-compat` package, so `labelNamingShapes`
(`scripts/api-compare/naming-shape.ts`) pairs ruby-compat files with nothing.
Examples:

- `delegate.ts` `__getobj__` / `__setobj__`: `Delegator#__getobj__`
  (`vendor/ruby/v3.3.11/lib/delegate.rb:190-200`).
- `big-decimal.ts` `_dump` / `_load`: `BigDecimal#_dump` / `._load`
  (`vendor/ruby/v3.3.11/ext/bigdecimal/bigdecimal.c:781,805`).
- `set.ts` `_hash`: `Set`'s `@hash` (`vendor/ruby/v3.3.11/lib/set.rb:243`).
- `invalid-byte-sequence-error.ts` `_errorBytes` &c.: the hidden ivars
  `transcode.c:4627-4633` reads.
- `repl-adapter.ts` `HelperMethodBase._description` / `._instance`:
  `IRB::HelperMethod::Base` (`vendor/ruby/v3.3.11/lib/irb/helper_method/base.rb:4-15`);
  `ReplServerLike#_handleError` is Node's `REPLServer` member.

## Acceptance criteria

- [ ] The labeller pairs ruby-compat files with the vendored Ruby stdlib /
      MRI entities they port (a Ruby-side manifest for `vendor/ruby/v3.3.11/lib`,
      or a C-ext name table), so Ruby-named rows label `rails-underscore` / `ivar`.
- [ ] The rows left are converged (renamed, made TS-private) or receipted
      `@internal` + `@noRailsEquivalent PERMANENT|CONVERGEABLE`.
- [ ] `--list ruby-compat` reports `invented 0`.
