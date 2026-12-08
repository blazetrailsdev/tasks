---
title: "call-args-walker-folds-fail-new-like-raise-new"
status: draft
updated: 2026-12-08
rfc: "0127-fidelity-tooling-signals-and-hygiene"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/extract-ruby-api.rb` normalizes an unqualified
`fail` to `raise` in the call-SET walker (`walk_for_calls`, `:5171`:
`name = "raise" if name == "fail" && !@defines_fail`) but not in the
call-ARGUMENT walker: `call_site_name` (`:5433-5444`) returns `fail` as is, so
`@raised_new = name == "raise" ? raised_construction(args) : nil` (`:5412`)
never fires for `fail X.new(args)`. The TS side folds `throw new X(args)` into
the raise and records no `new` site, so the Ruby stream carries one `new` more
than the TS stream and `parity:api:calls:args` reports a `shape` mismatch.

Found on `Devise::Models.check_fields!`
(`vendor/devise/v5.0.4/lib/devise/models.rb:67`:
`fail Devise::Models::MissingAttribute.new(failed_attributes)`), ported at
`packages/devise/lib/models.ts` `checkFieldsBang` as
`throw new MissingAttribute(failedAttributes)`. That call site carries
`@missingRailsArgs new — CONVERGEABLE call-args-walker-folds-fail-new-like-raise-new`.

## Acceptance criteria

- `call_site_name` (or the `@raised_new` guard at `:5412`) treats an
  unqualified `fail` as `raise` under the same `!@defines_fail` condition the
  call-set walker uses, so `fail X.new(args)` records no separate `new` site.
- A fixture case in the extractor's tests covers `fail X.new(a)` beside
  `raise X.new(a)`.
- The `@missingRailsArgs new` receipt on `checkFieldsBang` in
  `packages/devise/lib/models.ts` is deleted and `pnpm parity:api:calls:args`
  stays green for devise.
- Any baseline row elsewhere that the fold makes stale is deleted in the same PR.
