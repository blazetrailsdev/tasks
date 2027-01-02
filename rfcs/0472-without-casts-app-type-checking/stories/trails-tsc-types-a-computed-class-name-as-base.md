---
title: "trails-tsc types an association with a computed className as Base"
status: ready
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

`this.hasOne("me", { className: this.name, foreignKey: "id" })` mirrors the Rails
`has_one :me, class_name: name`. trails-tsc pastes the source text of the expression into the
getter it generates, which is a syntax error and gives dozens of errors for one association.
`trails-parity scaffold` writes a throwing expression in that place, with the same result.

`targetNamed` (`packages/activerecord-cli/lib/type-virtualization/resolve-target.ts:76`) strips
quotes and returns the rest. It already answers `Base` for a constant path it cannot resolve.

## Acceptance criteria

- [ ] A `className` or `sourceType` that is no string literal is typed as `Base`, unless
      trails-tsc can already resolve it to a class.
- [ ] A `through` association that goes over such an association is typed as `Base`, or by its
      own `sourceType` or `className`.
- [ ] No source text of an option ever reaches generated TypeScript as a type.
- [ ] Tests cover `this.name` and a call expression.
