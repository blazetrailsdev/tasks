---
title: "Delete ruby-compat's Module class and carrier machinery"
status: blocked
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: ["ruby-compat"]
deps:
  [
    "actionpack-drop-ruby-compat-module-class",
    "actionview-drop-ruby-compat-module-class",
    "activemodel-drop-ruby-compat-module-class",
    "activerecord-drop-ruby-compat-module-class",
    "activesupport-drop-ruby-compat-module-class",
    "trailties-drop-ruby-compat-module-class",
    "did-you-mean-drop-ruby-compat-module-class",
    "i18n-drop-ruby-compat-module-class",
    "msgpack-drop-ruby-compat-module-class",
    "live-include-module-sites-after-module-super-conversion",
    "generated-attribute-methods-without-live-include",
    "renderers-add-uses-reopenable",
    "collector-mime-methods-use-reopenable",
    "abstract-controller-rendering-drops-the-carrier",
    "routing-url-for-uses-reopenable",
    "routing-url-for-plain-modules-through-reopenable",
    "routing-url-for-and-collector-plain-modules",
    "actionview-rendering-layouts-and-lookup-accessors-drop-the-carrier",
    "lazily-define-attributes-defines-before-the-include",
    "module-subclasses-with-no-late-definitions-drop-the-carrier",
    "deprecated-constant-proxy-drops-the-carrier",
  ]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Capstone: on trails b93373ccb0 (2026-12-01), 23 non-test new Module( and 23 superMethod( lines and 7 class X extends Module remain in packages/*/lib outside ruby-compat (actionpack 13/15, actionview 4/5, activerecord 4/3, activemodel 1/0, activesupport 1/0), plus 92 test-file sites, 91 of them in ruby-compat's own tests. Gated by the live-include stories blocked on the owner's ruling: live-include-module-sites-after-module-super-conversion, generated-attribute-methods-without-live-include, actionpack-renderers-and-rendering-chain-without-live-include, routing-url-for-and-collector-plain-modules."
closed-reason: null
---

## Context

Last step of `remove-ruby-compat-module-class` (RFC 0154), after every
package has dropped `new Module(...)`. What is left in ruby-compat itself:

- `packages/ruby-compat/src/include.ts:183` `export class Module` and its
  carrier machinery (`carriers`, `carrierOf`, `nestedModules`,
  `includerCarriers`, `singletonCarriers`, `relinkIncluders`, `isLinkOf`,
  `linksOf`), plus every `instanceof Module` arm in `include()`,
  `prepend()`, `extendObject()`, `featureHook`, `publicInstanceMethods`,
  `entryOwner` and `rbModConstSet`.
- `include.ts` `Object.setPrototypeOf(rbCClass, Module)` (Ruby's
  `Class < Module`).
- `packages/ruby-compat/src/marshal.ts:372,647,1065-1066,1112,1128,1151,1228-1232`:
  dumping/loading a module and `extmod` lists are typed on `Module`.
- `rbModConstSet` paths only a `Module` or class value, so a plain-object
  namespace (`psych-to-yaml.test.ts:12` `YAMLSpecs`,
  `marshal.trails.test.ts:42` `Geo::Kind`) gets no classpath; how a
  plain-object module is recognised needs an owner decision.
- Tests of the class itself: `packages/ruby-compat/src/include.test.ts`
  (about 40 `new Module()` sites).
- CLAUDE.md § "`singleton_class` is a per-object subclass" (the "ruby-compat
  `Module` instance is a plain object with a real singleton class" sentence)
  and § "Ruby protocol methods…" lazy_route_set bullet describe a `Module`
  instance.

## Acceptance criteria

- `export class Module` and the carrier machinery are deleted.
- Marshal, `rbModConstSet` and `rbCClass` no longer reference `Module`.
- The two CLAUDE.md passages are updated.
- No carrier-like replacement is introduced.
