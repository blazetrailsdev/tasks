---
title: "trails-tsc singularizes the name of a collection association only"
status: draft
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: views-and-trails-tsc
packages: ["activerecord-cli"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`this.hasOne("authorData")` fails under trails-tsc with `Cannot find name 'AuthorDatum'`.
`hasOne("bookMetadata")` looks for `BookMetadatum`.

Rails singularizes the name of a collection only: `derive_class_name` is
`class_name = class_name.singularize if collection?`, then `camelize`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/reflection.rb:833-837`).
`resolveAssociationTarget` and `targetClassOf`
(`packages/activerecord-cli/lib/type-virtualization/resolve-target.ts:15` and `:73`) call
`classify`, which singularizes, for every kind of association.

## Acceptance criteria

- [ ] `hasOne` and `belongsTo` derive the class with `camelize` alone. `hasMany` and
      `hasAndBelongsToMany` singularize first.
- [ ] The same holds for the association a `through` goes over.
- [ ] Tests cover `hasOne("authorData")` and `hasMany("authors")`, directly and behind a
      `through`.
