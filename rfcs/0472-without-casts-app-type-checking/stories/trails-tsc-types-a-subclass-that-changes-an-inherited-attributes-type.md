---
title: "trails-tsc types a subclass that changes an inherited attribute's type"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12211
claim: "2027-01-02T10:31:35Z"
assignee: "trails-tsc-integer-key-writers-reject-non-key-values"
blocked-by: null
closed-reason: null
---

## Context

Rails lets a subclass change an attribute's type: `apply_pending_attribute_modifications` applies the
superclass's modifications and then the class's own
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_registration.rb:81-89`), and `enum` and
`serialize` go through it with `decorate_attributes`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/enum.rb:241`,
`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/serialization.rb:207`).
`trails-tsc` cannot express that where the new type is not assignable to the superclass's: TypeScript
rejects the merged interface (TS2415 and TS2430, "incorrectly extends"). trails#12181 left two outcomes.

**The attribute has no column: the type is wrong.** In

```ts
class ApplicationRecord extends Base {
  static {
    this.attribute("nick", "string");
  }
}
class Post extends ApplicationRecord {
  static {
    this.serialize("nick");
  }
}
```

`post.nick` stays `string`, and Rails gives the serialized value. The same holds for an `enum` over an
`attribute` that is not a string, and for an `enum` with keys that a superclass's `enum` lacks. See
`narrowsEnum` and `isNarrowed` in
`packages/activerecord-cli/lib/type-virtualization/synthesize.ts`, and the cases "keeps the superclass's
reader for …" and "redefines a superclass's enum with …" in
`packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.

**The attribute has a column in the subclass's table: the class does not compile.** With
`this.attribute("sent_at", "string")` in `ApplicationRecord` and `this.attribute("sent_at", "integer")` in
`Post`, `ApplicationRecord` gets `get sent_at(): string` and `Post` gets `get sent_at(): number`.
`renderSchemaColumnDeclares` does not look at the superclass's type. That is older than trails#12181. The
generated `…Was()`, `…Change()` and the rest of `attributeMethodFamily` clash in the same way.

The error was compiled for the emitted shapes by hand, not for a whole app.

## Acceptance criteria

- A subclass that changes an inherited attribute's type with `attribute`, `enum` or `serialize` is typed by its own call, as in Rails, with and without a column of that name.
- The generated subclass compiles against its superclass, in a type test under `packages/activerecord/dx-tests/virtualized/`.
- Both hold in `trails-tsc` and in the editor.
