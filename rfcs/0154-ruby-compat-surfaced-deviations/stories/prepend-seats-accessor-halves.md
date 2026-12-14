---
title: "addressable: RestoreOnFailure is a module prepended with prepend()"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["addressable", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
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

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- `prepend()` seats a module's `get` and `set` halves. A prepended setter-only module reaches the class's own setter through `rbCallSuper`, and the class's getter still answers.
- `packages/ruby-compat/test/include.test.ts:67` covers a getter only.
- `packages/addressable/lib/uri.ts:1246-1290` still rewrites each setter's descriptor by hand.

## Acceptance criteria

- [ ] `RestoreOnFailure` is a plain-object module and `prepend(URI, RestoreOnFailure)`, with each setter's `super` as `rbCallSuper`. The descriptor loop and its `CONVERGEABLE` receipt are deleted.
- [ ] `include.test.ts` covers a prepended setter-only module that calls `super`.
