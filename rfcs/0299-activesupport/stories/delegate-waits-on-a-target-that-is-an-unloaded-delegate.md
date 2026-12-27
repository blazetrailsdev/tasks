---
title: "delegate waits on a target that is itself an unloaded delegate"
status: draft
updated: 2026-12-27
rfc: "0299-activesupport"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`delegate` waits for a target that is an association still loading: the reader
answers a Promise, and the delegated member answers a function that can also be
awaited (`awaitable`, `packages/activesupport/lib/delegation.ts:260`).

`receiverValue` (`packages/activesupport/lib/delegation.ts:90`) waits only where a
segment of a dotted target is a real `Promise`. Where the segment is itself such
a delegate, `sendOrRead` hands back the function uncalled and the next segment is
read off that function:

```ts
delegate.call(Shelf.prototype, "page", { to: "box" }); // box is a Promise
delegate.call(Reader.prototype, "title", "name", { to: "shelf.page" });
```

`await reader.title` and `await reader.name` are right at first. Once any `Shelf`
has read `page` with `box` loaded, `title` resolves to a generated function and
`name` to `""`, the function's own name, with no error. The delegates installed by
`property` and by the `descriptor?.get` arm (`as:`) have the same shape. Found in
review of trails#11928. No target in the repo takes this path yet.

Rails evaluates the whole receiver before the send, `_ = shelf.page`, whatever
defines `page`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/delegation.rb:124,135`).

## Acceptance criteria

- [ ] `receiverValue` waits on a segment that is an unloaded delegate as it waits on
      a Promise, and calls it where the member is a method. Only values `generate`
      made are recognised, so a Relation, which is also thenable, is unchanged.
- [ ] A delegate whose whole target is an unloaded delegate (`to: "page"`) does the
      same, and calls through with its arguments.
- [ ] An unused read of such a chain with a nil target is no unhandled rejection.
- [ ] `packages/activesupport/test/delegation.trails.test.ts` reads a delegate
      through a delegate before and after a loaded read.
