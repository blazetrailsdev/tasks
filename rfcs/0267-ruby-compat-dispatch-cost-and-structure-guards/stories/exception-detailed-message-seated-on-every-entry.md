---
title: "Install Exception#detailed_message on every ruby-compat entry point"
status: draft
updated: 2026-12-03
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Exception#detailed_message` is defined at VM boot in MRI (`vendor/ruby/v3.3.11/error.c`, `Init_Exception`). In trails it is installed by `packages/ruby-compat/lib/exc-detailed-message.ts` (`Exception.prototype.detailedMessage = excDetailedMessage`). Since trails#11032 the only importer is `packages/ruby-compat/lib/object.ts`, where it used to be the barrel. A plain-node entry at `exception`, `standard-error`, `name-error`, `argument-error`, `runtime-error` or `classpath` leaves `Exception.prototype.detailedMessage` undefined, while `exception.ts:39` declares it unconditionally.

It cannot be imported from `exception.ts`: `exc-detailed-message.ts` imports `argument-error.ts` and `runtime-error.ts`, which `extend Exception`, so entering at `exception.ts` would evaluate them in TDZ.

## Acceptance criteria

- Every entry point that loads `Exception` installs `detailedMessage`. One option is to define it in `exception.ts`'s class body, with its raise sites reaching `ArgumentError` / `RuntimeError` at call time without a module-eval edge.
- A plain-node import of `dist/exception.js` alone gives `typeof Exception.prototype.detailedMessage === "function"`, and no entry in `ruby-compat/dist` hits a TDZ.
