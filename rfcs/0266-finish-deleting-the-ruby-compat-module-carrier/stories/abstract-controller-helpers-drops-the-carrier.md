---
title: "AbstractController::Helpers and its ClassMethods drop the carrier"
status: in-progress
updated: 2026-12-06
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: [actionpack]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11193
claim: "2026-12-06T17:32:24Z"
assignee: "abstract-controller-helpers-drops-the-carrier"
blocked-by: null
closed-reason: null
---

## Context

On trails main (2026-12-05) the only `new Module(` sites left outside ruby-compat and the question 3 testing modules are `packages/actionpack/lib/abstract-controller/helpers.ts:233` (`ClassMethods`) and `:247` (`Helpers`), from `vendor/rails/v8.0.5.2/actionpack/lib/abstract_controller/helpers.rb`. No story covered them: `module-type-imports-and-instanceof-outside-ruby-compat` (RFC 0154) names this file only for its `rbObjIsKindOf(_, Module)` check.

## Acceptance criteria

- [ ] `Helpers` and `ClassMethods` are plain-object modules; `Helpers` keeps `extend(Helpers, Concern)` as the port does today (`helpers.ts:248`; Rails `extend ActiveSupport::Concern`, `vendor/rails/v8.0.5.2/actionpack/lib/abstract_controller/helpers.rb:10`), the same shape the other converted Concern modules use, with no `new Module(` or `superMethod(` in `helpers.ts`; each `super` is inlined with `@inlinedFrom` or written `rbCallSuper`.
- [ ] This story assumes nothing is defined on either module after it is included; `ready` and `est-loc: 150` hold only under that assumption. If the conversion finds a late definition, the story stops, files a follow-up under RFC 0266's rulings (one owner: the reopenable mark per amended question 1; many includers: RFC 0275) with the RFC 0275 mechanism story as its dep, and does not work around it.
- [ ] actionpack's helpers tests pass unchanged, and `pnpm parity:modules:tighten` lowers actionpack's marks.
