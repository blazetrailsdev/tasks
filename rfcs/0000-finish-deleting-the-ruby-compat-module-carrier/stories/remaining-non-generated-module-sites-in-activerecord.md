---
title: "ActiveRecord's Marshalling::Methods and the attribute-methods super site drop the carrier"
status: draft
updated: 2026-12-01
rfc: "0000-finish-deleting-the-ruby-compat-module-carrier"
cluster: no-ruling
packages: [activerecord]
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

Two carrier uses in `packages/activerecord/lib` are not themselves generated-method modules:

- `marshalling.ts:51`: `export const Methods = new Module().include({ ... })`, a fixed set of methods known at load.
- `attribute-methods.ts:115-116`: a walk that tests `method.owner instanceof GeneratedAttributeMethods`, which reads the carrier subclass as the owner's type. (`method.superMethod()` on the next line is `Method#super_method`, not the carrier's `superMethod`.)

## Acceptance criteria

- [ ] `Marshalling::Methods` is a plain-object module.
- [ ] The `attribute-methods.ts` owner walk is restated against whatever `generated-methods-modules-define-onto-their-owner` settles, or converted here if it does not depend on it; the PR body says which.
- [ ] `pnpm parity:modules:tighten` is run.
