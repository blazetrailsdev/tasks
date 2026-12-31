---
title: "Sorbet annotations are not read as application code"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: readiness
packages: [app-parity]
deps: [app-parity-fixture-with-large-app-idioms]
deps-rfc: []
est-loc: 130
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

Sorbet is a non-goal of trails, because TypeScript has types of its own. App parity reads
its annotations as Ruby code that has to be ported:

```ruby
class Book < ApplicationRecord
  extend T::Sig
  include T::Helpers

  sig { params(name: String).returns(T::Boolean) }
  def rename(name) = T.must(author).update(name: name)
end
```

- `--readiness` lists `Book.sig`, `Book.params`, `Book.returns`, `params.returns` and
  `T.must` as unresolved or unknown calls. In a controller, the `params(...)` of a
  signature counts as a call to `ActionController::StrongParameters#params`.
- `T.must(author).update` is unresolved, because the wrapper hides its argument.
- The `const` and `prop` lines of a `T::Struct`, and the `enums do` block of a `T::Enum`,
  are calls to unknown methods too.
- The `models` level counts `Book include T::Helpers`, an item that no port can match.
- `plan gems` credits `sorbet-runtime` with each of these lines, and any other gem that
  defines a method called `params`.

The calls are read by `CallVisitor` in `packages/app-parity/lib/extract-rails-calls.rb`,
the macros by `packages/app-parity/lib/extract-ruby-app.rb`.

## Acceptance criteria

- [ ] A `sig` with a block is not read, nor are `extend T::Sig`, `extend T::Helpers`,
      `extend T::Generic`, `include T::Helpers`, `abstract!`, `interface!`, `final!`,
      `sealed!`, `requires_ancestor`, `mixes_in_class_methods`, `type_member`,
      `type_template` and `T.type_alias`.
- [ ] In a class whose superclass is `T::Struct`, `T::ImmutableStruct` or
      `T::InexactStruct`, `const` and `prop` are not calls. In a `T::Enum`, neither are
      `enums` and the `new` of each value. The superclass itself is neither a call nor a
      call site of a gem. Methods that such a class defines, and the calls in them, are
      read as in any other class.
- [ ] `T.must(x)`, `T.let(x, …)`, `T.cast(x, …)`, `T.unsafe(x)` and `T.bind(x, …)` are
      read as `x`, so a call on them resolves as a call on `x`.
- [ ] This holds only in a file where `T` is Sorbet's: an app that defines its own `T` or
      its own `sig` method is read as before.
- [ ] No Sorbet name is left in the readiness, `plan gems` or `models` output of the
      fixture app, whose signatures, wrappers, struct and enum all have to be read for
      this.
- [ ] `params` inside a controller's method body still counts.
