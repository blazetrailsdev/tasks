---
title: "ActionView's Rendering, Layouts and LookupContext::Accessors drop the carrier"
status: in-progress
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: needs-ruling
packages: [actionview]
deps: [renderers-add-uses-reopenable, claude-md-records-live-include-rulings]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11128
claim: "2026-12-05T00:56:25Z"
assignee: "actionview-rendering-layouts-and-lookup-accessors-drop-the-carrier"
blocked-by: null
closed-reason: null
---

## Context

Four `new Module(` and five `superMethod(` sites remain in `packages/actionview/lib`: `layouts.ts:48` (`LayoutConditions`), `layouts.ts:254` (`Layouts`), `rendering.ts:318` (`Rendering`) and `lookup-context.ts:27` (`Accessors`, built as `Object.assign(new Module(), { DEFAULT_PROCS })`).

No open story covers them. `actionview-module-super-blocked-on-actionpack-modules` (RFC 0197, done, trails#10019) has as its first criterion that `git grep -nE 'new Module\(|\.superMethod\(' -- packages/actionview/src` is empty; the tree has since moved to `packages/actionview/lib`, so that grep is empty for the wrong reason.

Two of the four are tied to shapes that wait on the owner's live-include ruling:

- `ActionView::Rendering` and `Layouts` call `super` into actionpack's rendering chain, which RFC 0275's `renderers-add-uses-reopenable` converts (it superseded `actionpack-renderers-and-rendering-chain-without-live-include`). A plain module's copied method outranks a carrier link, so these convert with or after that chain.
- `LookupContext.register_detail` (`vendor/rails/v8.0.5.2/actionview/lib/action_view/lookup_context.rb:21-37`) defines methods on `Accessors` each time it is called. The four calls in `lookup-context.ts:421-437` run at module evaluation, before any include, but an application calling `registerDetail` later is a definition after the include.

## Acceptance criteria

- [ ] No `new Module(` or `superMethod(` is left in `packages/actionview/lib`.
- [ ] `LayoutConditions` is a plain-object module; the PR body states whether it had any reason to be a carrier.
- [ ] `Rendering` and `Layouts` convert in the same PR as, or after, the actionpack rendering chain, each `super` inlined with `@inlinedFrom` or written `rbCallSuper` per CLAUDE.md § "A module method's `super` is inlined the same way".
- [ ] `LookupContext::Accessors` is a plain-object module with `DEFAULT_PROCS` as a constant member; a `registerDetail` call after the include does not reach existing includers, the permanent limit RFC 0266 question 2 ruled (option B), cited at the definition.
- [ ] `pnpm parity:modules:tighten` lowers actionview's marks to 0.
