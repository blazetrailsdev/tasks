---
rfc: "0000-finish-deleting-the-ruby-compat-module-carrier"
title: "Finish deleting the ruby-compat Module carrier"
status: draft
created: 2026-12-01
updated: 2026-12-01
owner: "@deanmarano"
packages:
  - "ruby-compat"
  - "actionpack"
  - "actionview"
  - "activerecord"
  - "activemodel"
  - "activesupport"
  - "scripts"
clusters:
  - no-ruling
  - needs-ruling
  - capstone
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Finish deleting the ruby-compat Module carrier

## Summary

CLAUDE.md rules that a Ruby module is a plain object or a class and that
ruby-compat's `Module` carrier is being deleted. RFC 0197 did most of it and is
closed, but 23 `new Module(` sites, 23 `superMethod(` sites and 7
`class X extends Module` remain, the capstone story is parked with an October
block reason, and no open story owns the tail. This RFC owns it.

## Motivation

Counted in `packages/*/lib` outside ruby-compat on trails `b93373ccb0`:

| Use                      | Sites | Where                                                                       |
| ------------------------ | ----- | --------------------------------------------------------------------------- |
| `new Module(`            | 23    | actionpack 13, actionview 4, activerecord 4, activemodel 1, activesupport 1 |
| `superMethod(`           | 23    | actionpack 15, actionview 5, activerecord 3                                 |
| `class X extends Module` | 7     | activemodel 3, activerecord 3, activesupport 1                              |

On 2026-10-21 the first two were 123 and 146. The carrier itself is a 598-line
class (`packages/ruby-compat/lib/include.ts:217-814`), and ruby-compat's own
tests build 91 more.

- RFC 0197 is closed with all 50 stories done.
- `delete-ruby-compat-module-class-final` is `blocked` in RFC 0123; its reason
  quotes 123 and 146.
- `parity:modules` is only-shrink, so it prevents growth and drives nothing.
- Fifteen drafts listed by `triage-carrier-only-ruby-compat-deviation-stories`
  cannot be closed or restated until the carrier is gone.

The seven subclasses are exactly Rails' seven `class X < Module`:

| Class                         | Rails                                                        | Defines methods after it is included?           |
| ----------------------------- | ------------------------------------------------------------ | ----------------------------------------------- |
| `AcceptsMultiparameterTime`   | `active_model/type/helpers/accepts_multiparameter_time.rb:6` | No                                              |
| `InstanceMethodsOnActivation` | `active_model/secure_password.rb:182`                        | No                                              |
| `DeprecatedConstantProxy`     | `active_support/deprecation/proxy_wrappers.rb:120`           | No; it overrides three feature hooks            |
| `LazilyDefineAttributes`      | `active_model/validations/acceptance.rb:27`                  | In Rails yes; the port already defines eagerly  |
| `EnumMethods`                 | `active_record/enum.rb:295`                                  | Yes, on each `enum` call                        |
| `GeneratedAttributeMethods`   | `active_record/attribute_methods.rb:25`                      | Yes, when the schema loads                      |
| `GeneratedRelationMethods`    | `active_record/relation/delegation.rb:71`                    | Yes, one method at a time from `method_missing` |

## Design

### A `Module` subclass is a plain class whose instances are modules

Checked against `packages/ruby-compat/dist`: `include()` already accepts an
instance of a plain class as a module. Its own enumerable members, accessors
included, are copied as instance methods. Its class's methods are not copied.
`isModuleIncluded` and `includedModules` report it, `rbObjClass(mod)` answers
the class, the `included` symbol hook fires, and `rbCallSuper` from a copied
method reaches the host's superclass method.

That is Ruby's `class X < Module`: a method of the class is a singleton method
of the module, and what `initialize` defines is what the includer gets. So a
subclass with no late definition drops `extends Module` and writes its instance
methods as own enumerable members in the constructor.

One gap: `featureHook` does not find `appendFeatures` when it is a method of
the module's class. `deprecated-constant-proxy-drops-the-carrier` closes it.

### `super` chains

A module method whose Rails body calls `super` is inlined into each including
class with `@inlinedFrom` where the includers are a closed set, and keeps its
body in the module with `rbCallSuper` where application code includes it
(CLAUDE.md § "A module method's `super` is inlined the same way"). The
actionpack and actionview rendering modules call `super` into each other, so
they convert as one unit.

### Late definition

A member added to a plain-object module after `include()` does not reach the
includer, and including again does not copy it. CLAUDE.md allows only
reordering. Eight sites cannot be reordered; they are the two open questions.

## Non-goals

- **A replacement carrier.** Nothing spliced into a prototype chain stands in
  for `Module`.
- **Changing how `include()` copies.** The plain-class shape needs no change to
  it beyond `featureHook`.
- **The `Proxy` rows** (`methodMissingPrototype`). A Proxy spliced for
  `method_missing` is a different mechanism, ratified in CLAUDE.md § "Ruby
  protocol methods with a different JS mechanism".

## Alternatives considered

- **Reopen RFC 0197.** Its 50 stories are done and its design stands; what is
  left needs two rulings 0197 did not ask for.
- **Leave the seven subclasses on the carrier.** The capstone cannot land while
  any `extends Module` remains, and four of the seven need no ruling.

## Rollout

1. No ruling needed: `module-subclasses-with-no-late-definitions-drop-the-carrier`,
   `lazily-define-attributes-defines-before-the-include`,
   `deprecated-constant-proxy-drops-the-carrier`,
   `actionpack-rendering-chain-drops-super-method`,
   `actionview-rendering-and-layouts-drop-super-method`,
   `remaining-non-generated-module-sites-in-activerecord`.
2. After the rulings: `generated-methods-modules-define-onto-their-owner`,
   `generated-relation-methods-without-a-carrier`.
3. `ruby-compat-tests-drop-new-module`.
4. Rehome in and land `delete-ruby-compat-module-class-final` (RFC 0123),
   `module-type-imports-and-instanceof-outside-ruby-compat`,
   `burn-down-subpath-module-imports` and
   `triage-carrier-only-ruby-compat-deviation-stories` (the ruby-compat
   deviations RFC).

## Verification

- `scripts/parity/module-count-mark.json` reaches 0 for every package and is
  deleted.
- `grep -rn "extends Module\b\|new Module(\|superMethod(" packages/*/lib packages/*/test`
  returns nothing.
- `export class Module` is gone from `packages/ruby-compat/lib/include.ts`.

## Open questions

1. **May a generated-methods module define onto its one owning class?** Seven
   sites create a module, include it into one class in the same expression
   (`Module.new.tap { |mod| include mod }`, `EnumMethods.new(self)`), and
   define methods on it later. The module has one owner, not a list of
   includers. Option A: a definition on the module is installed on the owner's
   prototype unless the class body already answers the name, with `super`
   seated by `rbSeatSuper`. Option B: each site is ruled separately.
   Recommendation: A. It is write-through, which the operator has ruled on
   before, so it is the operator's call.
2. **What does `GeneratedRelationMethods` do without a carrier?** It is
   included into four relation delegate classes per model and per descendant
   model, and it is a cache. Option A: an includer-list exception beside
   `RoutesHelpers.with`. Option B: do not generate, and answer every delegated
   call through the Proxy miss. The cost of B is not measured;
   `generated-relation-methods-without-a-carrier` measures it before the ruling
   is asked for.

Both are deferred to those two stories, which are blocked on the ruling. Phase
1 and phase 3 do not depend on either.

## Changelog

- 2026-12-01: initial RFC
