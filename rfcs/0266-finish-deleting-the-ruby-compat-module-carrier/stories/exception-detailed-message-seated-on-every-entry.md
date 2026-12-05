---
title: "Install Exception#detailed_message on every ruby-compat entry point"
status: blocked
updated: 2026-12-04
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: [ruby-compat]
deps:
  - top-level-seat-in-a-leaf-module
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-04T01:46:35Z"
assignee: "core-classes-seat-themselves-on-top-level"
blocked-by: "operator ruling: the story's own Decisions section leaves rbInspect's import-free path OPEN (TopLevel seat for the inspect entry vs moving the highlight inspect behind the ArgumentError seat)"
closed-reason: null
---

## Context

`Exception#detailed_message` is defined at VM boot in MRI (`vendor/ruby/v3.3.11/error.c`, `Init_Exception`). In trails it is installed by `packages/ruby-compat/lib/exc-detailed-message.ts` (`Exception.prototype.detailedMessage = excDetailedMessage`). Since trails#11032 the only importer is `packages/ruby-compat/lib/include.ts` (beside the `Kernel.rand` seat; it was the barrel before). Importing it from `object.ts` puts it into the 34-module import cycle and raises the boot-graph marks. A plain-node entry at `exception`, `standard-error`, `name-error`, `argument-error`, `runtime-error`, `classpath`, `object`, `array`, `hash` or `thread` leaves `Exception.prototype.detailedMessage` undefined, while `exception.ts:39` declares it unconditionally.

It cannot be imported from `exception.ts`: `exc-detailed-message.ts` imports `argument-error.ts` and `runtime-error.ts`, which `extend Exception`, so entering at `exception.ts` would evaluate them in TDZ.

## Acceptance criteria

- Every entry point that loads `Exception` installs `detailedMessage`. One option is to define it in `exception.ts`'s class body, with its raise sites reaching `ArgumentError` / `RuntimeError` at call time without a module-eval edge.
- A plain-node import of `dist/exception.js` alone gives `typeof Exception.prototype.detailedMessage === "function"`, and no entry in `ruby-compat/dist` hits a TDZ.

## Decisions from `top-level-seat-in-a-leaf-module` (trails#11071)

- `TopLevel` lives in `packages/ruby-compat/lib/classpath.ts`, which has no runtime imports, and `argument-error.ts` / `runtime-error.ts` seat `TopLevel.ArgumentError` / `TopLevel.RuntimeError`. `exception.ts` reads `ArgumentError` (`check_highlight_keyword`, `vendor/ruby/v3.3.11/error.c:1511`) and `RuntimeError` (`rb_decorate_message`, `vendor/ruby/v3.3.11/eval_error.c:128`) through that seat at call time.
- `rbModToS` is replaced by `rbClassPath` from `classpath.ts` (no imports): `rb_decorate_message` reads `rb_class_name` (`vendor/ruby/v3.3.11/variable.c:483`), which is the class path.
- `rbInspect` has no import-free path, and this is still OPEN: it needs an operator ruling before this story starts. The candidates are (a) a `TopLevel` seat for the inspect entry, set by `object.ts`, which CLAUDE.md § "Call-time constant resolution" does not cover for a function, or (b) moving `detailed_message`'s highlight-option `inspect` call behind the same seat as `ArgumentError`.
