---
title: "scaffold-writes-fields-of-inherited-sorbet-structs"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12129
claim: "2026-12-31T17:29:51Z"
assignee: "app-parity-reads-calls-on-block-parameters-and-self"
blocked-by: null
closed-reason: null
---

## Context

`scaffold` writes the fields of a class whose superclass is `T::Struct`, `T::ImmutableStruct` or `T::InexactStruct`
(`SorbetData` in `packages/app-parity/lib/extract-ruby-app.rb`, `Sorbet.base_of` in `packages/app-parity/lib/sorbet.rb`).
Sorbet also lets an app subclass its own `T::InexactStruct`:

```ruby
class Base < T::InexactStruct
  const :a, Integer
end
class Child < Base
  const :b, Integer
end
```

`Child` is written as `export class Child extends Base {}`: the field `b` is dropped and nothing says so. The Ruby script
reads one file at a time, and `Base` may be in another one, so it cannot know that `Child` is a struct.

## Acceptance criteria

- [ ] The `const` and `prop` of a class that descends from an app's struct, in the same file or another, are fields of the
      scaffolded class.
- [ ] Its constructor takes the inherited fields too and passes them to `super`.
- [ ] They are readers for the `api` surface, and no calls for readiness, as those of a direct `T::Struct` are.
- [ ] A `const` or `prop` of a class that descends from no struct is left as it is.
- [ ] A test type-checks a struct and its subclass in two files.
