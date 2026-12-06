---
title: "AbstractController::Helpers and its ClassMethods drop the carrier"
status: ready
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: [actionpack]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On trails main (2026-12-05) the only `new Module(` sites left outside ruby-compat and the question 3 testing modules are `packages/actionpack/lib/abstract-controller/helpers.ts:233` (`ClassMethods`) and `:247` (`Helpers`), from `vendor/rails/v8.0.5.2/actionpack/lib/abstract_controller/helpers.rb`. No story covered them: `module-type-imports-and-instanceof-outside-ruby-compat` (RFC 0154) names this file only for its `rbObjIsKindOf(_, Module)` check.

## Acceptance criteria

- [ ] `Helpers` and `ClassMethods` are plain-object modules (`Helpers` extended with `Concern`), with no `new Module(` or `superMethod(` in `helpers.ts`; each `super` is inlined with `@inlinedFrom` or written `rbCallSuper`.
- [ ] If a member turns out to be defined on either module after it is included, the site is handled under RFC 0266's rulings (one owner: reopenable mark per the amended question 1; many includers: RFC 0275), and the PR body says which.
- [ ] actionpack's helpers tests pass unchanged, and `pnpm parity:modules:tighten` lowers actionpack's marks.
