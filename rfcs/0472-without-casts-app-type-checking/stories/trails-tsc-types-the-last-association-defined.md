---
title: "trails-tsc-types-the-last-association-defined"
status: in-progress
updated: 2027-01-01
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12181
claim: "2027-01-01T19:51:43Z"
assignee: "trails-tsc-types-the-last-association-defined"
blocked-by: null
closed-reason: null
---

## Context

Of two associations of one name, `trails-tsc` types the first. In

```ts
static {
  this.hasMany("owners", { className: "User" });
  this.hasMany("owners", { className: "Robot" });
}
```

`owners` is typed `AssociationProxy<User>`. In Rails the last one wins: `add_reflection` replaces the
entry of that name (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/reflection.rb:23-27`), and
`define_readers` defines the reader again
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/builder/association.rb:102-110`).

`synthesizeDeclares` skips a name it has already emitted
(`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:188`), and `buildClassInfo`
(`packages/activerecord-cli/lib/type-virtualization/walker.ts`) puts the calls of a concern's
`included` hook after the class's own. So the class's own association also wins over one from a
concern that is included after it, where Rails gives the concern's.

trails#12167 fixed the same fault for scopes: `definedScopes` orders them by `ClassInfo.calledAt`, the
position of the call, or of the `include` for a concern's.

## Acceptance criteria

- Of two associations of one name in a class, the last gives the type.
- With a concern that declares the same association, the later of the `include` and the class's own
  call gives the type, in `trails-tsc` and in the editor.
- A `through` association reads the last one too.
- An association that a model macro adds still gives way to one the model declares.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/`.
