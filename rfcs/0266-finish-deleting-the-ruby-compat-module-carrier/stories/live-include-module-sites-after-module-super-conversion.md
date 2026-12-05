---
title: "live-include-module-sites-after-module-super-conversion"
status: in-progress
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: [ruby-compat]
deps:
  - activemodel-activesupport-module-super-inlined-into-includers
  - activerecord-module-super-and-live-include-sites
  - claude-md-records-live-include-rulings
  - ruby-compat-define-method-writes-through-to-includers
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11157
claim: "2026-12-05T12:24:21Z"
assignee: "live-include-module-sites-after-module-super-conversion"
blocked-by: null
closed-reason: null
---

## Context

The module-super conversion (stories `activemodel-activesupport-module-super-inlined-into-includers`
and `activerecord-module-super-and-live-include-sites`) left every remaining `new Module` in
activemodel / activesupport / activerecord on a live include: methods are defined on the
module after a class includes it, or a module's `super` reaches such a module. Root CLAUDE.md
§ "A Ruby module is a plain object or a class module" leaves each of these "on a `Module` until
its own story settles it". Sites at the time of writing:

- `activemodel/src/attribute-methods.ts:358` and `activesupport/src/current-attributes.ts:227`
  `generatedAttributeMethods` (`attribute_methods.rb`, `current_attributes.rb`); tracked by
  `generated-attribute-methods-without-live-include`.
- `activerecord/src/attribute-methods.ts:174` `GeneratedAttributeMethods`
  (`attribute_methods.rb:42-50`), `core.ts:681` `generatedAssociationMethods` (`core.rb:442`),
  `relation/delegation.ts:119` `GeneratedRelationMethods` (`relation/delegation.rb:57`).
- `activerecord/src/enum.ts:130` `EnumMethods` (`enum.rb`); see `enum-methods-module-carrier-overridable`.
- `activerecord/src/store.ts:53` `_storeAccessorsModule` (`store.rb:211-217`); see
  `converge-store-accessors-module-include`.
- `activerecord/src/marshalling.ts:54` `Methods`: `format_version=` aliases / removes
  `marshal_dump` after `Base` includes it (`marshalling.rb:6-16`).
- `activerecord/src/encryption/encryptable-record.ts:80` `override_accessors_to_preserve_original`
  (`encryptable_record.rb:109-127`): its accessors' `super` reaches the generated attribute
  accessors, which are defined after the include, so `rbCallSuper`'s include-time snapshot
  misses them (tried; the `ignore_case` tests in `encryptable_record_test.rb` go red). See
  `encryption-preserve-original-accessors-call-super`.

The `instanceof Module` checks in activesupport (`class-attribute.ts`, `delegation.ts`,
`code-generator.ts`, `module-ext.ts`, `rescuable.ts`) stay while any `Module` exists.

## Acceptance criteria

- Each site is converted under RFC 0266's rulings (no carrier, no includer list), or closed by
  the story already named for it:
  - `GeneratedAttributeMethods`, `generatedAssociationMethods`, `EnumMethods`, the store
    accessors and the encrypted-attribute accessors (one owner): each module carries RFC 0275's
    `reopenable` mark and defines later members with `rbModDefineMethod`, which writes through
    to its one includer (question 1, amended 2026-12-04). A site's Rails-level guard still runs
    first.
  - `GeneratedRelationMethods`: stops generating; a delegated call answers through the
    Relation Proxy's miss path (question 2, option C).
  - `Marshalling::Methods`: either the alias is fixed before `Base` includes it, with a later
    `format_version=` a permanent limit, or `marshal_dump` reads the format version at call
    time. The implementer picks whichever passes `marshalling_test.rb`'s ports, and the PR
    body records which (question 2, option B).
- No `new Module` / `superMethod` remains in activemodel, activesupport or activerecord.
