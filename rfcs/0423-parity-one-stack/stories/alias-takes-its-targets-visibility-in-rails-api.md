---
title: "alias-takes-its-targets-visibility-in-rails-api"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11960
claim: "2026-12-27T17:40:00Z"
assignee: "alias-takes-its-targets-visibility-in-rails-api"
blocked-by: null
closed-reason: null
---

## Context

`process_alias` and `process_alias_method`
(`packages/parity/lib/api-compare/extract-ruby-api.rb:2044-2103`) record an alias
with the visibility of the section it is written in (`current_visibility`). Ruby
gives an alias its target's visibility: `rb_alias` reads
`visi = METHOD_ENTRY_VISI(orig_me)` (`vendor/ruby/v3.3.11/vm_method.c:2316-2326`).

The two differ in `alias :overlaps? :overlap?`, written after `private`, whose
target is public
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/range/overlap.rb:39`).
`rails-api.json` says `overlaps?` is private, so the privates manifest and every
gate that reads visibility do too. 96 aliases in the manifest are recorded as
private or protected.

`resolve_aliases!` (`extract-ruby-api.rb:2157-2222`) already finds each alias's
target to copy its params. `parity:api:visibility` leaves every alias out of its
population until this is fixed (`compared` in
`packages/parity/lib/api-compare/lint-visibility.ts`).

## Acceptance criteria

- [ ] An alias whose target the extractor finds takes the target's visibility at
      the point of the alias. A later `private :alias_name` still wins.
- [ ] `overlaps?` is public in `rails-api.json`, with an extractor test.
- [ ] `lint-visibility.ts` counts resolved aliases, and its header and
      `docs/parity-gates.md` no longer name the exception. A mark this raises is
      converged in the port, not raised.
