---
title: "ruby-compat: URI::Generic defines hash and eql?, so URI::GID inherits both"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["globalid", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

`GID` now extends `Generic` (`packages/globalid/lib/uri/gid.ts:36`) and inherits
its `==` as `equals` (`packages/ruby-compat/lib/uri/generic.ts:648`). `Generic`
still lacks the two members beside it in
`vendor/ruby/v3.3.11/lib/uri/generic.rb`:

- `hash` (`:1404-1406`) is `self.component_ary.hash`.
- `eql?` (`:1408-1412`) is same class, same `parser`, and
  `component_ary.eql?(oth.component_ary)`. Unlike `==`, it does not normalize.

So `rbEql` of two equal GIDs is `false`, and `uniq` or a ruby-compat `Hash` keyed
by one treats them as different. `GlobalID#hash`
(`packages/globalid/lib/global-id.ts`) calls `rbHash(this.uri)`, which falls back
to a hash of the URI string. Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] `Generic` defines `hash()` and `eql()` with the bodies above, citing
      `generic.rb`, and `GID` inherits both.
- [ ] A test pins that two GIDs with the same components are `eql?` and hash
      alike, and that two differing only in the case of the app are `==` and not
      `eql?`.
- [ ] A `GID` and a `GlobalID` over it hash apart, as `global_id_test.rb:244-248`
      asserts.
