---
title: "parity: the unshift credit for Array#prepend accepts any local or expression receiver"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: calls-and-receipts
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12203
claim: "2027-01-02T01:31:47Z"
assignee: "attribute-on-load-include-to-hook-target-class"
blocked-by: null
closed-reason: null
---

## Context

trails PR 8456 added `["prepend", { form: "unshift", receivers: "explicit" }]` to
`NATIVE_FORM_ANALOGUES` (`packages/parity/lib/api-compare/enumerable-idioms.ts`), so a TS `.unshift(...)` call
credits Ruby's `Array#prepend` (`vendor/ruby/v3.3.11/array.c:8640`). The credit refuses the
receiver kinds `self`, `const` and unproven `ivar`, and makes no receiver-name match, because
`__update_callbacks`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/callbacks.rb:693-698`) chains
`self.descendants.prepend(self)` where the port must hold the array in a local.

So a `Module#prepend` off a local or an expression (`klass.prepend(mod)`,
`singleton_class.prepend(mod)`) is credited whenever the paired TS body also makes any
`.unshift(...)` call. No body does today.

## Converged shape

The Ruby extractor (`packages/parity/lib/api-compare/extract-ruby-api.rb#receiver_kind`) proves the receiver
of a credited `prepend` an Array (an `array` kind, or a chain ending in an Array-returning method
such as `descendants`), and the credit is refused for every other kind.

## Acceptance criteria

- [ ] `significantCallsForReceivers({ prepend: ["local"] }, undefined, new Set(["unshift"]))`
      keeps `prepend` significant.
- [ ] `ClassMethods.__updateCallbacks` (`packages/activesupport/lib/callbacks.ts`) stays credited
      with no `@missingRailsCall` receipt, and `pnpm parity:api:calls` is green.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`significantCallsForReceivers({ prepend: ["local"] }, undefined, new Set(["unshift"]))` still answers that `prepend` is not significant, so a local receiver of any class is credited.
