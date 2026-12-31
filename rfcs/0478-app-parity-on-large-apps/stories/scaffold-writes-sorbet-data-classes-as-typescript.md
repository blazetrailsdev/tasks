---
title: "scaffold writes Sorbet structs and enums as TypeScript"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: [app-parity]
deps: [app-parity-skips-sorbet-annotations, app-parity-fixture-with-large-app-idioms]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12114
claim: "2026-12-31T12:59:46Z"
assignee: "app-parity-reads-rake-tasks"
blocked-by: null
closed-reason: null
---

## Context

```ruby
class Page < T::Struct
  const :number, Integer
  prop :text, T.nilable(String)
end
class PaperStock < T::Enum
  enums do
    Paper = new("paper")
  end
end
```

`scaffold` writes `class Page extends Struct` and `class PaperStock extends Enum`, with
`Struct` and `Enum` declared as `any` under a `TODO` that says that they have no known
port. They never will have one: TypeScript has native types. Both classes throw on load,
and the fields and values are lost.

## Acceptance criteria

- [ ] A `T::Struct` becomes a class with no superclass, whose constructor takes an object
      with the declared fields. A `const` is `readonly`, a default is kept when it is a
      literal, and a field with a default is optional.
- [ ] A `T::Enum` becomes a `const` object with its literal values, and a type of the same
      name.
- [ ] Field types are mapped for the scalar types, `T.nilable`, `T::Array`, `T::Hash`,
      `T.any` and the app's own classes. Any other type is `unknown`.
- [ ] Methods that such a class defines are written as in any other class.
- [ ] No generated file has an import, a comment or a name from Sorbet.
- [ ] The generated struct and enum of the fixture app type-check and load, and the errors
      listed for them in its test are gone.
- [ ] Nothing is added to a trails package at runtime. Signatures of other methods are not
      translated.
