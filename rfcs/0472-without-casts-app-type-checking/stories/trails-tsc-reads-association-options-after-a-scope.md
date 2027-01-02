---
title: "trails-tsc reads the options of an association that has a scope"
status: ready
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: views-and-trails-tsc
packages: ["activerecord-cli"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`this.hasOne("lastPage", (rel) => rel.order("id"), { className: "Page" })` fails under
trails-tsc with `Cannot find name 'LastPage'`. `hasMany` with a scope does the same.

Rails takes the scope before the options: `has_one(name, scope = nil, **options)`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations.rb:1628`, and `:1427`,
`:1824`, `:2008` for the other three macros). `readAssociationCall`
(`packages/activerecord-cli/lib/type-virtualization/walker.ts:1530`) reads
`const [nameArg, optsArg] = call.arguments`, so it takes the scope for the options and drops
`className`, `through`, `source`, `sourceType` and `polymorphic`. When a class of the guessed
name exists, the type is wrong without an error.

## Acceptance criteria

- [ ] `belongsTo`, `hasOne`, `hasMany` and `hasAndBelongsToMany` read their options after a
      scope written as an arrow function, a `function` or a name, and after an explicit `null`
      or `undefined`.
- [ ] An association without a scope reads its options from the second argument, as before.
- [ ] `className`, `through` with `source`, and `polymorphic` are each tested behind a scope.
- [ ] The editor plugin gives the same type as the command line.
