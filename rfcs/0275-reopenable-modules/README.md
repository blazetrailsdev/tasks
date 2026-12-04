---
rfc: "0275-reopenable-modules"
title: "Reopenable modules: one sanctioned write-through to a module's includers"
status: active
created: 2026-12-04
updated: 2026-12-04
owner: "@deanmarano"
packages:
  - "ruby-compat"
  - "actionview"
  - "actionpack"
  - "actiontext"
  - "autolink"
  - "scripts"
clusters:
  - mechanism
  - convergence
  - ruling
priority: 2
---

# RFC 0275 — Reopenable modules: one sanctioned write-through to a module's includers

## Summary

Ruby gems add view helpers by reopening an Action View module after
`ActionView::Base` has included it (`module ActionView::Helpers::TextHelper;
def auto_link`). Ruby's includers share the module's method table
(`rb_include_module`, `vendor/ruby/v3.3.11/class.c:1179`), so the new method
reaches every existing view. trails' `include()` copies members at include
time, so it does not. Four sites already work around this with a hand-rolled
includer list and write-through loop, each ratified one at a time in CLAUDE.md
and each written differently. This RFC replaces them with one opt-in mechanism
in ruby-compat: a module marked **reopenable** has its includers recorded by
`include()` itself, and `Module#define_method` (`rbModDefineMethod`) on such a
module writes the method through to every live includer with Ruby's lookup
guards. CLAUDE.md's per-module exception list becomes one rule.

## Motivation

The includer-list exception in CLAUDE.md, "A Ruby module is a JS object or a
JS class", is a growing allowlist of operator rulings:

| Site                                                        | File                                                                                                                                  | Ruling                            |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `NamedRouteCollection` path / url helpers, `MountedHelpers` | `packages/actionpack/lib/action-dispatch/routing/route-set.ts:575,720-800`; `abstract-controller/trailties/routes-helpers.ts:123-163` | 2026-10-29, widened 2026-11-10    |
| ActionText's reopen of `FormHelper` / `FormBuilder`         | `packages/actionview/lib/helpers/form-helper.ts:1122-1140`; `packages/actiontext/lib/app/helpers/action-text/tag-helper.ts:174-191`   | 2026-11-17                        |
| `RoutingUrlFor`                                             | `packages/actionview/lib/routing-url-for.ts:34-75`                                                                                    | (route-set widening)              |
| rails_autolink's reopen of `TextHelper`                     | `packages/actionview/lib/helpers/text-helper.ts:406-431`; `packages/autolink/lib/helpers.ts:205-225` (trails#11077)                   | not recorded; blocks trails#11077 |

Each site re-derives the same guards, and they drift. Review of trails#11077
found the first TextHelper version (copied from the mega branch) overwrote an
includer's own method, skipped `rbClearMethodCache()`, and recorded a subclass
re-include so the module's copy shadowed a superclass override. The ActionText
copy has the last bug still: `FormHelper`'s `included` hook records a
re-including subclass (`include()` fires `included` on the
`isModuleMethodTablePresent` path, `packages/ruby-compat/lib/include.ts:1596-1600`).

More gems will do this. Every Rails plugin that ships view helpers reopens an
Action View module (lexxy, in the Campfire port, is the next candidate). Under
the current rule each one needs a new operator ruling and a new loop.

RFC 0266's ruling (2026-12-03) — "Many includers: no list. The includer list
above is not widened" — was made for framework code that defines into a module
after the include (`Renderers.add`, `register_detail`, `Collector`'s Mime
callback, `format_version=`), where fixing the set before the include works.
A gem reopening a helper module cannot be ordered that way: the gem depends on
actionview, so actionview cannot import it, and nothing makes an application
import the gem before `ActionView::Base` is evaluated.

## Design

### 1. The mark

A module opts in where it is defined, in its own package:

- plain-object module: a non-enumerable `[reopenable]: true` member (the
  symbol exported from `@blazetrails/ruby-compat/include`, like `included`);
- class module: `static readonly [reopenable] = true`, beside `[classModule]`.

The mark carries `@noRailsEquivalent PERMANENT` citing the CLAUDE.md section.
Unmarked modules are unaffected: no record, no cost, and RFC 0266's ruling
still governs them.

### 2. `include()` records includers

When `mod` is reopenable, `include(klass, mod)` (and `prepend`) records
`new WeakRef(klass.prototype)` in a ruby-compat-private table keyed by `mod`.
It does not record when:

- `mod`'s method table is already present in `klass`'s ancestry
  (`isModuleMethodTablePresent`), mirroring `include_modules_at`'s skip
  (`vendor/ruby/v3.3.11/class.c:1253`);
- `klass` is itself a module: the record is made when that module is later
  included in a class, through the recorded-module append in
  `rbModAppendFeatures`, so nesting through `ActionView::Helpers` needs no
  special case.

No hand-written `_includers` set or `included` hook remains at any site.

### 3. `Module#define_method` writes through

`rbModDefineMethod` (`packages/ruby-compat/lib/method-cache.ts:155`) is the
port of `rb_mod_define_method` (`vendor/ruby/v3.3.11/proc.c:2325`). It gains
a plain-object-module arm and, for a reopenable `mod`:

1. defines `mid` on the module (so a later include copies it normally);
2. for each live recorded prototype, defines `mid` there unless the prototype
   has its own `mid` that is not the module's previous copy
   (`!Object.hasOwn(proto, mid) || proto[mid] === previous`) — the class's own
   method outranks the module's, as in Ruby's lookup;
3. seats `super` with `rbSeatSuper`, as it does today;
4. prunes dead `WeakRef`s and calls `rbClearMethodCache()` once.

A gem reopen is then written as Ruby's `def` inside `module X` is: one
`rbModDefineMethod(TextHelper, "autoLink", autoLink)` per method. A Ruby
`def` in a reopened module and `define_method` share `rb_add_method`, so one
port covers both.

### 3b. A later `include` into a reopenable module writes through

Since Ruby 3.0, `include` into a module that classes already include reaches
those classes too: `rb_include_module` walks the module's subclass list after
`include_modules_at`, skipping an includer whose ancestry already holds
`other` (`vendor/ruby/v3.3.11/class.c:1189-1215`). So when
`include(mod, other)` runs with `mod` reopenable, each of `other`'s instance
methods is written to `mod`'s live recorded prototypes with the same guard and
`super` seating as § 3, and `other` is recorded in each includer's ancestry so
`isModuleIncluded` answers as Ruby's `include?` does. This is the case
`RoutingUrlFor.static include` handles by hand today (the routes' `url_helpers`
included into `RoutingUrlFor` after `ActionView::Base` has included it).

### 4. CLAUDE.md

The per-module paragraphs in "A Ruby module is a JS object or a JS class"
(the `RoutesHelpers.with` exception and its 2026-11-10 and 2026-11-17
widenings) are replaced by one rule, plus the route-set remainder named in
§ Non-goals: _a module that code is ported to define
into after it has been included, where no load order can put the definition
first, is marked reopenable; its later members are defined with
`rbModDefineMethod`._ RFC 0266's "many includers: no list" stays for every
site where the set can be fixed before the include.

## Non-goals

- **A live shared method table.** The write-through is a copy at definition
  time. `remove_method` / `undef_method` after include are not ported here.
- **Removal write-through.** `NamedRouteCollection#clear!` deletes each helper
  from its includers and restores a lower module's copy
  (`_removeFromIncluders`, `route-set.ts:589-810`), and its includers are
  filtered per kind (`_appendIncluder(proto, supportsPath)`: url-only against
  path-and-url). Neither is `define_method`. Both stay at the route set as a
  ratified remainder, and CLAUDE.md keeps one sentence for them.
- **Marking modules by default.** Tracking is opt-in per module; ordinary
  includes keep their current cost.
- **Reversing RFC 0266 for framework sites.** `register_detail` and
  `format_version=` keep "fix the set before the include". Two exceptions are
  operator rulings (2026-12-04):
  - `AbstractController::Collector`'s Mime callback is marked reopenable,
    because Rails' own tests register a Mime type after the include
    (`actionpack/test/controller/mime/respond_to_test.rb:334-337`) and call it
    on an existing collector (`collector.rb:21-23`).
  - `ActionController::Renderers` is marked reopenable, because turbo-rails
    adds `turbo_stream` in its `turbo.renderer` initializer
    (`lib/turbo/engine.rb:81`; `packages/turbo/lib/engine.ts:168-176`) after
    `Base` includes `Renderers::All`
    (`packages/actionpack/lib/action-controller/base.ts:749`). turbo depends
    on actionpack, so the set cannot be fixed before the include.
- **Converting RFC 0266's one-owner sites.** They are a third consumer of the
  mechanism (operator, 2026-12-04): RFC 0266 question 1's seven one-owner
  sites (`GeneratedAttributeMethods`, `generated_attribute_methods`,
  `GeneratedAssociationMethods`, store accessors, `EnumMethods`, the
  encrypted-attribute accessors, `LazilyDefineAttributes`' column arm) are
  marked reopenable and define with `rbModDefineMethod`, with one recorded
  includer. Where the module is an instance of a plain class, the instance
  carries the plain-object arm's mark. RFC 0266's stories carry the
  conversions; this RFC only provides the mechanism.
- **The `Module` carrier.** No carrier is spliced into a prototype chain; this
  stays within CLAUDE.md's "no third shape".

## Alternatives considered

- **Keep ratifying site by site.** Each gem needs a ruling and a new loop, and
  the loops drift (the bugs above).
- **Load order only.** Not enforceable for a gem that depends on actionview.
- **Move the gem's helpers into actionview** (e.g. `auto_link` into
  `TextHelper`, where Rails had it before 3.1). Breaks file-path fidelity with
  the vendored gem and the standalone package.
- **Record every module's includers.** Ruled out by the operator; opt-in keeps
  the cost and the surface to the modules that need it.
- **A Proxy on the includer's prototype.** A runtime carrier by another name.

## Rollout

1. `ruby-compat-reopenable-module-mark` — the symbol, the record in `include()`
   / `prepend()`, with the ancestry skip.
2. `ruby-compat-define-method-writes-through-to-includers` — the plain-object
   arm and the guarded write-through in `rbModDefineMethod` (§ 3), and the
   later-include write-through in `include()` (§ 3b).
3. Convergence, each independent after 1–2:
   `form-helper-actiontext-reopen-uses-reopenable`,
   `text-helper-autolink-reopen-uses-reopenable`,
   `routing-url-for-uses-reopenable`,
   `route-set-named-routes-use-reopenable`,
   `collector-mime-methods-use-reopenable`.
4. `claude-md-reopenable-modules-rule` — the CLAUDE.md rewrite, after 3.

## Verification

- `grep -rnwE "_includers|_appendIncluder|isIncludedMember" --include='*.ts' packages/*/lib`
  returns hits only in `route-set.ts` and `routes-helpers.ts`, for the removal
  remainder (`_removeFromIncluders`, the `supportsPath` flag, and
  `isIncludedMember`, which removal reads at `route-set.ts:788,800`); every
  other site has none. No baseline count is given: `text-helper.ts` and `packages/autolink`
  arrive with trails#11077.
- CLAUDE.md's three dated includer-list widenings (2026-10-29, 2026-11-10,
  2026-11-17) are gone, replaced by one rule.
- ruby-compat tests cover: an own method is not overwritten; a subclass
  re-include is not recorded; a nested module include is recorded at the
  class; a GC'd includer is pruned; `rbClearMethodCache` runs once per define.
- The 27 autolink tests and actiontext's `rich_textarea` tests pass unchanged.

## Open questions

1. **Ratify the rule.** Options: (A) adopt the opt-in rule above;
   (B) adopt it but require an operator ruling per mark;
   (C) reject, and keep ratifying sites one at a time. Recommendation: A, with
   a mark visible in review as the control.
2. **The route set.** `NamedRouteCollection`'s helper modules are per-route-set
   classes reached through the `url_helpers` `included` hook, its singleton and
   its proxy class (`route-set.ts:1060-1100`). Its `clear!` also removes
   helpers from includers (`_removeFromIncluders`, `route-set.ts:589-810`), and
   it records each includer with a `supportsPath` flag (url-only against
   path-and-url). Does the generic record cover the three include paths for
   additions, with removal and the flag kept at the route set? Recommendation:
   yes. `route-set-named-routes-use-reopenable` converges `add_url_helper` and
   `define_mounted_helper` only; removal and the flag are the remainder named
   in § Non-goals. If an include path does not fit the generic record, the
   story closes `FALSIFIED:` naming it.
3. **trails#11077 in the meantime.** Ratify the TextHelper site as a one-off
   now (and converge it under
   `text-helper-autolink-reopen-uses-reopenable`), or block that PR on this RFC.
   Recommendation: ratify now; the code already follows the guards above.

## Changelog

- 2026-12-04: initial RFC
- 2026-12-04: per-story Verification commands; exact grep target in § Verification
- 2026-12-04: operator — `AbstractController::Collector` is marked reopenable;
  story `collector-mime-methods-use-reopenable`
- 2026-12-04: review — § 3b later-include write-through (RoutingUrlFor); route-set removal and `supportsPath` named as a ratified remainder; grep scoped to TS
- 2026-12-04: operator — `ActionController::Renderers` is marked reopenable
  (turbo's late `turbo_stream` renderer); story `renderers-add-uses-reopenable`
- 2026-12-04: operator — RFC 0266's one-owner sites are marked reopenable too (Non-goals); a class-instance module carries the mark on the instance
