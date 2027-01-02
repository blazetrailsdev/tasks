---
title: "trails-tsc resolves a className that is a Ruby constant path"
status: in-progress
updated: 2027-01-02
rfc: "0478-app-parity-on-large-apps"
cluster: scaffold
packages: ["activerecord-cli"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12194
claim: "2027-01-02T00:11:36Z"
assignee: "readiness-knows-what-gems-include-in-rails-classes"
blocked-by: null
closed-reason: null
---

## Context

`this.belongsTo("shelf", { className: "::Shop::Shelf" })` is legal, and `trails-parity scaffold`
writes it, since it copies the Ruby string. trails-tsc puts the string into the type it
generates: `get shelf(): ::Shop::Shelf | null`. That is a syntax error, and it hides every
other error of the file. `"Shop::Shelf"`, without the leading colons, is emitted raw too.

`resolveAssociationTarget`
(`packages/activerecord-cli/lib/type-virtualization/resolve-target.ts`) returns the option
with only its quotes removed, and `targetClassOf` in the same file does the same for a
`through:`.

## Acceptance criteria

- [ ] `belongsTo`, `hasOne`, `hasMany` and `hasAndBelongsToMany` with a `className` of
      `"::Shop::Shelf"` or `"Shop::Shelf"` are typed as the class `Shelf` that the app defines
      at that path, also where two namespaces have a class of one name.
- [ ] A path that names no class trails-tsc can see is typed as `Base`. No `::` ever reaches
      generated TypeScript.
- [ ] The same holds for the `sourceType` and the `through` target of an association.
- [ ] A test type-checks two scaffolded models that name each other by path.
