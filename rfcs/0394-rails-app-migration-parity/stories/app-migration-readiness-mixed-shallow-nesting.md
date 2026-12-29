---
title: "app-migration-readiness-mixed-shallow-nesting"
status: in-progress
updated: 2026-12-29
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12042
claim: "2026-12-29T22:15:43Z"
assignee: "app-migration-readiness-mixed-shallow-nesting"
blocked-by: null
closed-reason: null
---

## Context

`RouteVisitor` in `packages/app-parity/lib/extract-rails-calls.rb` keeps one `depth`, which
`resource` raises when the enclosing scope is shallow. Rails counts the enclosing resources that
are themselves shallow (`shallow_nesting_depth`,
`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/mapper.rb:2027`). The two differ
where `shallow: true` and `shallow: false` are mixed in one nesting, so the visitor records wrong
helper names:

```ruby
resources(:as, shallow: true) { resources(:bs, shallow: false) { resources :cs, shallow: true } }
```

Found in review of trails#11987. In a random comparison with the vendored mapper, the 5 of 3722
route files that differed all mixed the two.

## Acceptance criteria

- The helper names of a nesting that mixes `shallow: true` and `shallow: false` are those the
  vendored Action Pack generates.
- `packages/app-parity/test/cli.test.ts` covers one such nesting and fails without the change.
