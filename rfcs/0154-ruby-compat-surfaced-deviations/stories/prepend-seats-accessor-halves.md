---
title: "prepend-seats-accessor-halves"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat", "addressable"]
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

`prepend()` (`packages/ruby-compat/lib/include.ts`, `rbModPrependFeatures`) seats only a data-property method under its super slot: `rbSeatSuper(klass.prototype, key, descriptor.value, seated)` is handed `descriptor.value`, which is `undefined` for an accessor, and the module's descriptor then replaces the class's whole property. A prepended module that defines a Ruby writer (`def scheme=(value) ... super ... end`) therefore cannot be written as a plain-object module with a `set scheme` half: the class's getter is lost and `rbCallSuper` has nothing seated to reach.

`Addressable::URI` prepends such a module. `RestoreOnFailure`
(`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:2964-2987`) wraps sixteen setters so a failed assignment restores the saved components, each calling `super`. `packages/addressable/lib/uri.ts` (trails#11023) ports it as a loop at the bottom of the file that rewrites each setter's descriptor on `URI.prototype` by hand and calls the replaced setter directly, because `prepend()` cannot carry it.

`extend()` already resolves accessor halves independently (its JSDoc in the same file: "Accessor halves are resolved independently, since Ruby reads a getter (`key`) and a setter (`key=`) as two methods").

## Acceptance criteria

- `prepend()` seats a module's `get` / `set` half over the class's own half independently: a module defining only `set x` keeps the class's `get x`, and `rbCallSuper(this, setHalf, value)` reaches the class's own setter.
- `packages/ruby-compat/test/include.test.ts` covers a prepended setter that calls super, and a getter-only and setter-only module.
- `packages/addressable/lib/uri.ts` writes `RestoreOnFailure` as a plain-object module and `prepend(URI, RestoreOnFailure)`, with each setter's `super` as `rbCallSuper`; the hand-written descriptor loop is deleted.
