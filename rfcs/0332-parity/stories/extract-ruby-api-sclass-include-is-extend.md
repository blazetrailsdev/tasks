---
title: "extract-ruby-api-sclass-include-is-extend"
status: draft
updated: 2026-12-17
rfc: "0332-parity"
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

`packages/parity/lib/api-compare/extract-ruby-api.rb` buckets methods on
`@in_sclass`, but `process_include` (`:1716-1723`) and
`process_include_from_arg_paren` (`:1784-1791`) always append to
`target[:includes]`. So `class << self; include X; end`, which is `extend X`,
is recorded as an instance-side include.

Seen in trails#11522: `vendor/hashie/v5.2.0/lib/hashie/extensions/stringify_keys.rb`
ends with `class << self; include ClassMethods; end`. The manifest then holds
`Hashie::Extensions::StringifyKeys` with `includes: ["ClassMethods"]` and
`extends: []`, so compare.ts expects an instance-level
`stringify_keys_recursively!` that Ruby does not define, and reports
`stringifyKeysRecursivelyBang` missing although the static is ported.
`vendor/hashie/v5.2.0/lib/hashie.rb:180-183` has the same shape.

## Acceptance criteria

- [ ] An `include` inside `class << self` is recorded in `extends` (and in the
      `:extends` include group), in both the command and the paren form, with a
      test in `packages/parity/test/api-compare/extract-ruby-api.test.ts`.
- [ ] `extensions/stringify_keys.rb` scores 6/6 in `pnpm parity:api --package hashie`.
- [ ] Rows the change moves in other packages are converged, not baselined.
