---
title: "rbHash hashes an object that defines no hash by its identity"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: hashes-and-equality
packages: ["activerecord", "ruby-compat"]
deps: ["range-has-no-eql-or-hash"]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12213
claim: "2027-01-02T11:31:55Z"
assignee: "class-eqq-hand-rolled-as-fragile-source-regex"
blocked-by: null
closed-reason: null
---

## Context

`rbHash` (`packages/ruby-compat/lib/rb-hash.ts:77`) hashes any object that has
`equals` and no `hash` as `[constructor, toString()]`. For a class with the
default `toString`, every instance hashes alike, so a Hash or `group_by` reaches
`eql?` on objects Ruby never compares. In Ruby such an object hashes by identity
(`Kernel#hash`, `vendor/ruby/v3.3.11/object.c:4375`; `rb_obj_hash`,
`vendor/ruby/v3.3.11/hash.c:344`). trails#12122 fixed `Relation` by giving it a
`hash()` that Rails does not define, with a `@noRailsEquivalent PERMANENT`
receipt (`packages/activerecord/lib/relation.ts:1638`), because this arm could not
be narrowed there: ruby-compat's `Range` has `equals`, no `hash` and the default
`toString`, and relies on it, though its Ruby `hash` is by value.

Classes that define `==` and no `hash` in Rails, and fall in this arm:
`MacroReflection` (`activerecord/lib/active_record/reflection.rb`), `FromClause`
(`relation/from_clause.rb`), `AttributeSet`
(`activemodel/lib/active_model/attribute_set.rb`), and Flipper's `Type`
(`vendor/flipper/v1.5.1/lib/flipper/type.rb`, `eql?` and `==`), so a `Set` of two
equal `Types::Group`s holds one member here and two in Ruby (trails#12130).

## Acceptance criteria

- The arm covers only values whose Ruby `hash` is by value. Each ruby-compat class
  that relied on it (`Range` at least) has its own `hash`.
- An object with `equals`, no `hash` and the default `toString` hashes by identity.
- `Relation#hash`, its receipt and its `RelationMethodName` entry are deleted, and
  the preloader CTE tests in `association-loader-query.trails.test.ts` still pass.
- The PR gives a benchmark of the changed helper before and after, and it is not measurably slower.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Two objects that have `equals` and no `hash`, and are not equal, still get the same `rbHash`. `range-has-no-eql-or-hash` gives `Range` its own `hash`, which the first criterion here needs, so that story comes first.
