---
title: "trails-tsc types an association to a class whose superclass is any"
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

`trails-parity scaffold` declares the superclass from a gem with no port as `any`:

```ts
declare const GemModel: any;
export class Label extends GemModel {}
```

Another model with `this.hasMany("labels", { className: "Label" })` then fails under trails-tsc
with `Cannot find name 'Label'`, although the app defines the class. trails-tsc does not see it
as a model, so it writes the bare name without an import. The target comes from
`resolveAssociationTarget`
(`packages/activerecord-cli/lib/type-virtualization/resolve-target.ts`).

## Acceptance criteria

- [ ] An association whose class the app defines under a superclass of type `any` type-checks.
      Its type is that class if it can be imported, else `Base`.
- [ ] The same holds when a concern defines the association.
- [ ] A `className` that no file of the app defines is still an error, so a typo is reported.
