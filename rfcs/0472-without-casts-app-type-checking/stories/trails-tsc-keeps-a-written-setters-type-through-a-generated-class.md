---
title: "trails-tsc keeps a written setter's type through a class that generates the reader"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

Where a superclass writes only the setter of an attribute, trails-tsc keeps that setter's type in a subclass. TypeScript cannot name a setter's type, so where a class in between has generated the reader, `portableType` (`packages/activerecord-cli/lib/type-virtualization/synthesize.ts:549`) copies the written parameter type, and only when it is made of primitives. Any other type becomes `unknown`.

With `set made(value: Date)` in `W`, `attribute("made", "string")` in `Product extends W`, and `attribute("made", "integer")` in `Toy extends Product`, `new Toy().made = true` compiles. Behind a mixin call, `class K extends mix(W)`, a written getter of such a type keeps the whole attribute as `W` has it, so the subclass's writer is lost.

Rails keeps the superclass's `made=` and defines only the reader (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods.rb:165-179`), so the writer's type is the one `W` writes.

The converged shape carries the written type down the chain, for example in a type-only member like `_retypes` that the class in between gets.

## Acceptance criteria

- `new Toy().made = true` is an error and `new Toy().made = new Date()` compiles, with `W` in another file.
- Behind `mix(W)`, a written getter of a non-primitive type keeps its type and the subclass's writer is typed by its own call.
- The compile test "defines the reader and the writer that no superclass does" covers both.
