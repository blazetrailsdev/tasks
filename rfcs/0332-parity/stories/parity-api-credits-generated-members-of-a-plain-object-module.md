---
title: "parity-api-credits-generated-members-of-a-plain-object-module"
status: draft
updated: 2026-12-26
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found by the port in RFC 0409, where 61 of 1,051 methods read as missing although each is implemented. The extractor credits a generated method on a class prototype (`packages/parity/lib/api-compare/extract-ts-api.ts`, `extractPrototypeAssignmentForOf`), but not the same shapes on a module that is a plain object:

1. `for (const name of NAMES) Object.assign(Mod, { [name](…) {…} })`, the port of `NAMES.each { |name| class_eval "def #{name}…" }` in a module.
2. `Object.defineProperties(Mod, { name: { value: fn } })`, the plural of the shape `moduleInfoForSingleton` already reads.
3. `aliases.newName = Mod.oldName` through a cast const, the port of `alias_method` in a `ClassMethods` module.
4. `attr_accessor` in a module whose field is declared on the including class: an interface merged onto the module declares it, and `declarationOnlyInFile` refuses it.
5. Two nested `ClassMethods` modules in one Ruby file: only one TS export can hold the name, so the other's methods are uncredited, and `class-paths` prints "pairs with several Ruby classes and none is seated".

## Acceptance criteria

- [ ] Each shape has an extractor test on invented names, and a member with no implementation behind it still reads as missing.
- [ ] Shape 5 has a documented spelling that both `parity:api` and `parity:class-paths` accept.
- [ ] No trails package loses a credited method.
