---
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
title: "Finish deleting the ruby-compat Module carrier: the live-include ruling and the sites it does not cover"
status: active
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
  - "activejob"
  - "trailties"
  - "did-you-mean"
  - "scripts"
clusters:
  - no-ruling
  - needs-ruling
  - "conversion"
priority: 2
---

# RFC 0266 — Finish deleting the ruby-compat Module carrier

## Summary

CLAUDE.md rules that a Ruby module is a plain object or a class and that
ruby-compat's `Module` carrier is being deleted. RFC 0197 did most of it and is
closed. What remained was held by four stories parked in
`0123-blocked-convergence-holding`, all waiting on one owner ruling about
methods defined on a module after it is included. This RFC states that ruling
as three separate questions with options and files the sites no story covered.
The operator answered questions 1 and 2 on 2026-12-03 (§ Rulings), and the
parked stories and the capstone now live here. Question 3 was answered on 2026-12-05.

## Motivation

Counted in `packages/*/lib` outside ruby-compat on trails `b93373ccb0`:

| Use                      | Sites | Where                                                                       |
| ------------------------ | ----- | --------------------------------------------------------------------------- |
| `new Module(`            | 23    | actionpack 13, actionview 4, activerecord 4, activemodel 1, activesupport 1 |
| `superMethod(`           | 23    | actionpack 15, actionview 5, activerecord 3                                 |
| `class X extends Module` | 7     | activemodel 3, activerecord 3, activesupport 1                              |

On 2026-10-21 the first two were 123 and 146. The carrier itself is a 598-line
class (`packages/ruby-compat/lib/include.ts:217-814`).

Who holds what (the five 0123 stories now live here; State is the ruling each waited on; see § Rollout for order):

| Story                                                              | RFC         | State                                                         | Sites                                                                                                                                                                                            |
| ------------------------------------------------------------------ | ----------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `live-include-module-sites-after-module-super-conversion`          | 0123 → 0266 | question 1 / 2 (answered)                                     | activerecord's `GeneratedAttributeMethods`, `GeneratedAssociationMethods`, `GeneratedRelationMethods`, `EnumMethods`, store accessors, `Marshalling::Methods`, the encrypted-attribute accessors |
| `generated-attribute-methods-without-live-include`                 | 0123 → 0266 | question 1 (answered; trails#9056 ruled out an includer list) | ActiveModel's and `CurrentAttributes`' `generated_attribute_methods`                                                                                                                             |
| `actionpack-renderers-and-rendering-chain-without-live-include`    | 0123 → 0266 | question 1 / 2 (answered)                                     | `Renderers`, `All`, both `Rendering` modules, `ApiRendering`                                                                                                                                     |
| `routing-url-for-and-collector-plain-modules`                      | 0123 → 0266 | question 3 (answered C, 2026-12-05)                           | `Integration::Runner`, `RoutingAssertions` (`Routing::UrlFor` and `Collector` split out)                                                                                                         |
| `delete-ruby-compat-module-class-final`                            | 0123 → 0266 | gated by its `deps`                                           | the class, Marshal, `rbModConstSet`, ruby-compat's own tests                                                                                                                                     |
| none                                                               |             |                                                               | actionview's `Layouts`, `LayoutConditions`, `Rendering`, `LookupContext::Accessors`                                                                                                              |
| none                                                               |             |                                                               | four `Module` subclasses with no live include                                                                                                                                                    |
| `abstract-controller-helpers-drops-the-carrier` (filed 2026-12-05) | 0266        | ready                                                         | `AbstractController::Helpers`, its `ClassMethods`                                                                                                                                                |

So the tail is owned, but every owner is waiting on the same decision, and that
decision has been written only as "the live-include ruling". The blocked
stories describe three different shapes under that name.

The seven `extends Module` classes are exactly Rails' seven `class X < Module`:

| Class                         | Rails                                                        | Defines methods after it is included?           |
| ----------------------------- | ------------------------------------------------------------ | ----------------------------------------------- |
| `AcceptsMultiparameterTime`   | `active_model/type/helpers/accepts_multiparameter_time.rb:6` | No                                              |
| `InstanceMethodsOnActivation` | `active_model/secure_password.rb:182`                        | No                                              |
| `DeprecatedConstantProxy`     | `active_support/deprecation/proxy_wrappers.rb:120`           | No; it overrides three feature hooks            |
| `LazilyDefineAttributes`      | `active_model/validations/acceptance.rb:27`                  | In Rails yes; the port already defines eagerly  |
| `EnumMethods`                 | `active_record/enum.rb:295`                                  | Yes, on each `enum` call                        |
| `GeneratedAttributeMethods`   | `active_record/attribute_methods.rb:25`                      | Yes, when the schema loads                      |
| `GeneratedRelationMethods`    | `active_record/relation/delegation.rb:71`                    | Yes, one method at a time from `method_missing` |

The first three need no ruling. `LazilyDefineAttributes` was expected to need none either, because `setupBang` holds `klass` before it includes. trails#11015 found otherwise: for an ActiveRecord model whose accepted attribute is a column, `define_on` must ask `klass.attribute_method?(name)` after the schema loads (`acceptance.rb:57-63`), and an accessor defined early shadows the generated reader. It has one owner, so it is a question 1 site: the accessors that can be defined before the include are, and the column-backed arm writes through under the question 1 ruling.

## Design

### A `Module` subclass is a plain class whose instances are modules

Checked against `packages/ruby-compat/dist`: `include()` already accepts an
instance of a plain class as a module. Its own enumerable members, accessors
included, are copied as instance methods. Its class's methods are not copied.
`isModuleIncluded` and `includedModules` report it, `rbObjClass(mod)` answers
the class, the `included` symbol hook fires, and `rbCallSuper` from a copied
method reaches the host's superclass method.
`module-subclasses-with-no-late-definitions-drop-the-carrier` pins that as a
test before it relies on it.

That is Ruby's `class X < Module`: a method of the class is a singleton method
of the module, and what `initialize` defines is what the includer gets. So a
subclass with no late definition drops `extends Module` and writes its instance
methods as own enumerable members in the constructor.

One gap: `featureHook` does not find `appendFeatures` when it is a method of
the module's class. `deprecated-constant-proxy-drops-the-carrier` closes it.

### The three shapes behind "live include"

A member added to a plain-object module after `include()` does not reach the
includer, and including again does not copy it. CLAUDE.md § "A Ruby module is a
JS object or a JS class" allows only reordering, and ratifies an includer list
for route helpers and ActionText's form helpers and for nothing else.

1. **One owner, defined later.** The module is created and included into one
   class in the same expression (`Module.new.tap { |mod| include mod }`,
   `EnumMethods.new(self)`), then filled: `GeneratedAttributeMethods`, both
   `generated_attribute_methods`, `GeneratedAssociationMethods`, store
   accessors, `EnumMethods`, the encrypted-attribute accessors. Seven sites.
2. **Many includers, defined later.** `Renderers.add` after `Base` and `API`
   include `Renderers`; `Collector#generate_method_for_mime` from
   `Mime::Type.register_callback`; `GeneratedRelationMethods#generate_method`
   from `method_missing`; `LookupContext.register_detail` called by an
   application; `Marshalling::Methods` re-aliased by `format_version=`.
3. **A module included later into something already included.**
   `ActionView::RoutingUrlFor.include(Routing::UrlFor)` from the railtie, after
   view classes include `RoutingUrlFor`; `ActiveRecord::TestFixtures` included
   into `ActiveSupport::TestCase` after `IntegrationTest` is defined, which a
   seated `super` in `Integration::Runner` cannot see.

Each was an open question below; all three are answered (§ Rulings). The stories that convert the sites already
exist; this RFC does not restate them.

## Non-goals

- **A replacement carrier.** Nothing spliced into a prototype chain stands in
  for `Module`.
- **Deciding the three questions.** They are the operator's; this RFC lays out
  options and one measurement.
- **Re-filing the sites the RFC 0123 stories hold.** They were rehomed here
  with their ids once questions 1 and 2 were answered.
- **ruby-compat's own 91 `new Module(` test sites.** They are part of
  `delete-ruby-compat-module-class-final`.
- **The `Proxy` rows** (`methodMissingPrototype`). A Proxy spliced for
  `method_missing` is a different mechanism, ratified in CLAUDE.md § "Ruby
  protocol methods with a different JS mechanism".

## Alternatives considered

- **Leave everything in RFC 0123.** A holding RFC has no design section, and
  the decision its stories wait on has never been written down as a choice
  between options.
- **Reopen RFC 0197.** Its 50 stories are done and its design stands.
- **Leave the four no-ruling subclasses on the carrier until the ruling.** The
  capstone cannot land while any `extends Module` remains, and these four are
  independent of it.

## Rollout

1. No ruling needed (done): `module-subclasses-with-no-late-definitions-drop-the-carrier`, which pins the class-instance-module contract as a test, and `deprecated-constant-proxy-drops-the-carrier`.
2. `generated-relation-methods-proxy-miss-cost-is-measured`, so question 2 has
   its number (done).
3. The operator answers questions 1 and 2 (done, 2026-12-03, § Rulings), and
   the five RFC 0123 stories are rehomed here.
   `claude-md-records-live-include-rulings` writes the rulings into trails
   CLAUDE.md; every story in phase 4 depends on it.
4. Unblocked by questions 1 and 2 (as amended 2026-12-04):
   - Question 1, each after phase 3's CLAUDE.md story and RFC 0275's
     `ruby-compat-define-method-writes-through-to-includers`:
     `lazily-define-attributes-defines-before-the-include`,
     `generated-attribute-methods-without-live-include`,
     `live-include-module-sites-after-module-super-conversion` (which also
     holds the question 2 sites `GeneratedRelationMethods` and
     `Marshalling::Methods`).
   - Carried by RFC 0275: `renderers-add-uses-reopenable` (`Renderers`, `All`,
     both `Rendering` modules, `ApiRendering`),
     `collector-mime-methods-use-reopenable`, and
     `routing-url-for-uses-reopenable`.
   - After `renderers-add-uses-reopenable`:
     `actionview-rendering-layouts-and-lookup-accessors-drop-the-carrier`,
     then `abstract-controller-rendering-drops-the-carrier`.
   - After `routing-url-for-uses-reopenable`:
     `routing-url-for-plain-modules-through-reopenable` (`Routing::UrlFor` and
     actionview's `RoutingUrlFor` carrier).
5. Question 3 answered (C, 2026-12-05): `routing-url-for-and-collector-plain-modules`
   (`Integration::Runner`, `RoutingAssertions`) and
   `abstract-controller-helpers-drops-the-carrier`. Then
   `delete-ruby-compat-module-class-final`, whose `deps` name every story
   above. With the capstone, rehome in from
   `0154-ruby-compat-surfaced-deviations`:
   `module-type-imports-and-instanceof-outside-ruby-compat`,
   `burn-down-subpath-module-imports`,
   `triage-carrier-only-ruby-compat-deviation-stories`.

## Verification

- After phase 1: 3 `class X extends Module` are gone (7 to 4), and
  `pnpm parity:modules` marks for activemodel and activesupport are lower.
- After phase 5: `scripts/parity/module-count-mark.json` is 0 for every package
  and is deleted; `grep -rnE "extends Module\b|new Module\(|superMethod\(" packages/*/lib packages/*/test`
  returns nothing; `export class Module` is gone from
  `packages/ruby-compat/lib/include.ts`.

## Open questions

Phases 1 and 2 did not depend on any of these. Questions 1 and 2 are answered (§ Rulings) and gate phase 4; question 3 was answered on 2026-12-05 (C) and gates phase 5. Each question is deferred to the stories named with it.

1. **One owner, defined later.** May a module that one class creates and
   includes in the same expression define straight onto that class's prototype,
   skipping a name the class body already answers (the guard CLAUDE.md
   § "Generated attribute readers are properties" already requires), with
   `super` seated by `rbSeatSuper`? It is not an includer list, since the
   module has one owner; it is write-through. Options: (A) yes, as one rule for
   the seven sites; (B) each site ruled separately. Recommendation: A. Deferred to `live-include-module-sites-after-module-super-conversion` and `generated-attribute-methods-without-live-include`. The first of those also holds the two question 2 sites `GeneratedRelationMethods` and `Marshalling::Methods`; both questions are answered, so it is not split.
2. **Many includers, defined later.** Options: (A) widen the ratified includer
   list to these modules; (B) fix the set before the include and record a later
   `Renderers.add` / `register_detail` / Mime registration as a permanent
   limit; (C) for `GeneratedRelationMethods` only, stop generating and answer
   through the Proxy miss, at a cost
   `generated-relation-methods-proxy-miss-cost-is-measured` measured (below). No recommendation is made here. Answered: see § Rulings (2026-12-03, amended 2026-12-04: `Renderers.add` and `Collector`'s Mime callback are reopenable and carried by RFC 0275's `renderers-add-uses-reopenable` and `collector-mime-methods-use-reopenable`). Deferred to `live-include-module-sites-after-module-super-conversion` (`GeneratedRelationMethods`, `Marshalling::Methods`) and `actionview-rendering-layouts-and-lookup-accessors-drop-the-carrier` (`LookupContext.register_detail`).

   Measured by `scripts/bench/activerecord-relation-delegation.mts`
   (trails#11000), against built `dist` outside vitest, Node 26.13.0, best of 5
   runs, ns per call:

   | Call on a relation                                         | Generated method | Proxy miss |
   | ---------------------------------------------------------- | ---------------: | ---------: |
   | `rel.answer()`, a class method returning a constant        |              550 |      2,200 |
   | `rel.newestFirst()`, a scope                               |           56,000 |     55,000 |
   | `withDetails().newestFirst().limit(20)`, the `/feed` chain |           94,000 |     99,000 |

   Option C costs about 1.7 µs per delegated call. The generated method is
   about 50 ns over `rel.scoping(() => Post.answer())` called directly
   (500 ns). For a scope the difference is inside run-to-run noise, because
   building the relation costs about 25 times the miss path. One `/feed` request of
   `examples/twelve-dollar-server` makes 1 delegated call (`newestFirst`;
   counted over 101 requests on a locally instrumented build, none through the
   miss path), so option C adds about 0.12% to a 1,400 µs request.

3. **A module included later into something already included.** Options: (A)
   order the include first where the port controls it (the `RoutingUrlFor`
   railtie hook); (B) `rbCallSuper` resolves at call time instead of from a
   seat for these two sites; (C) a permanent limit. Narrowed 2026-12-04 (§ Rulings):
   the `RoutingUrlFor` site goes through RFC 0275 § 3b
   (`routing-url-for-plain-modules-through-reopenable`), so only B or C for
   `Integration::Runner` / `RoutingAssertions` remain. Answered C on
   2026-12-05 (§ Rulings). Deferred to
   `routing-url-for-and-collector-plain-modules`.

## Rulings

Operator, 2026-12-03:

- **Question 1: A.** One rule for every one-owner site. A module that one class
  creates and includes in the same expression defines later members straight
  onto that class's prototype, skipping a name the class body already answers,
  with `super` seated by `rbSeatSuper`. This is write-through to the single
  owner, not an includer list. It covers the seven sites listed under
  question 1, and `LazilyDefineAttributes`' column-backed accessors
  (trails#11015).
- **Question 2: B, with C for `GeneratedRelationMethods`.** The includer list is
  not widened.
  - `Renderers.add`, `LookupContext.register_detail` and `Collector`'s Mime
    callback: fix the set before the include. A call after the include does not
    reach existing includers. That is a permanent limit, recorded in CLAUDE.md.
  - `Marshalling::Methods`: the same rule. A `format_version=` after the include
    does not re-alias existing includers, unless the port reads the format
    version at call time, which needs no definition after the include.
  - `GeneratedRelationMethods`: stop generating, and answer through the Relation
    Proxy's miss path (about 0.12% of a `/feed` request, measured above).

Operator, 2026-12-04, with RFC 0275 (reopenable modules):

- **Question 1 is amended: one-owner sites use the reopenable mark.** Each
  one-owner module carries RFC 0275's `reopenable` mark, and its later members
  are defined with `rbModDefineMethod`, which writes through to its one
  recorded includer. The guards (a class's own method is kept, `super` seated
  by `rbSeatSuper`, `rbClearMethodCache()` once) live in ruby-compat in one
  place, not at seven sites. Where the module is an instance of a plain class
  (`EnumMethods`, `GeneratedAttributeMethods`, `LazilyDefineAttributes`), the
  instance carries the plain-object arm's mark, a non-enumerable
  `[reopenable]` own member set in the constructor; `static` on the class
  would mark the wrong object. A site's own Rails-level guard (for example
  `instance_method_already_implemented?`) still runs before it defines. Every
  question 1 story depends on `ruby-compat-define-method-writes-through-to-includers`.
- **Question 2: `Collector` and `Renderers` are reopenable.** Rails' own
  `respond_to` tests register a Mime type after the include, and turbo adds its
  renderer after `Base` includes `Renderers`; neither set can be fixed first.
  RFC 0275 carries both (`collector-mime-methods-use-reopenable`,
  `renderers-add-uses-reopenable`). `register_detail` and `format_version=` stay
  under B; `GeneratedRelationMethods` stays under C.
- **Question 3 narrows to one site.** `RoutingUrlFor.include(Routing::UrlFor)`
  after views include `RoutingUrlFor` is RFC 0275 § 3b's later include into a
  reopenable module (`routing-url-for-uses-reopenable`). What remains is
  `Integration::Runner` / `RoutingAssertions`, whose seated `super` cannot see
  `TestFixtures` included into `ActiveSupport::TestCase` later: options (B)
  call-time resolution or (C) a permanent limit.

Operator, 2026-12-05:

- **Question 3: C.** `rbCallSuper` keeps resolving from a seat; it does not
  resolve at call time for these two sites. `Integration::Runner` and
  `RoutingAssertions` become plain-object modules. Where the port controls the
  order (trailties' `test_help`), `TestFixtures` is included into
  `ActiveSupport::TestCase` before the integration modules are seated, which is
  the reordering CLAUDE.md already allows. A `TestFixtures` include that
  happens later than that is not seen by their seated `super`; that is a
  permanent limit, recorded in CLAUDE.md.
- **Tail:** `abstract-controller-helpers-drops-the-carrier` files the last
  `new Module(` sites outside ruby-compat that no story covered.
  `exception-detailed-message-seated-on-every-entry` is import-cycle work, not
  carrier removal, and moves to `0154-ruby-compat-surfaced-deviations`.

## Changelog

- 2026-12-01: initial RFC
- 2026-12-01: open question 2 carries the `GeneratedRelationMethods` measurement (trails#11000)
- 2026-12-03: operator rulings on questions 1 and 2; question 3 still open
- 2026-12-03: rehomed the five live-include stories in from RFC 0123
- 2026-12-03: Rollout rewritten for the partial ruling; `LazilyDefineAttributes` is a question 1 site; `Collector` split out; CLAUDE.md story filed
- 2026-12-04: question 1 amended to the RFC 0275 reopenable mark; `Collector` and `Renderers` move to RFC 0275; question 3 narrows to `Integration::Runner`; `Routing::UrlFor` split into `routing-url-for-plain-modules-through-reopenable`
- 2026-12-05: question 3 answered (C); `AbstractController::Helpers` filed; `exception-detailed-message-seated-on-every-entry` moved to RFC 0154
