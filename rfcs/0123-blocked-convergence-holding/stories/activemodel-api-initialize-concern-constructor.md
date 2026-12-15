---
title: "activemodel: ActiveModel::API#initialize joins the host constructor chain (blocked on a constructor hook)"
status: closed
updated: 2026-12-14
rfc: "0123-blocked-convergence-holding"
cluster: skips
packages: ["activemodel"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Superseded by activemodel-inlines-api-attributes-and-serialize-cast-value-initialize, whose criteria name this story. The owner decision of 2026-10-08 replaced the include()-time hook: Model's constructor is now API#initialize's body and the missingRailsCall receipt is gone. The remaining SCOPED_SKIP_GROUPS entry is a criterion of that story."
---

## Context

`SCOPED_SKIP_GROUPS[14]` exempts `ActiveModel::API#initialize` (`vendor/rails/v8.0.2/activemodel/lib/active_model/api.rb:78-81`): in Ruby it is an
`initialize` on a Concern that joins the including class's constructor chain through `super`. trails
keeps it as an exported `initialize` function each including class calls from its own constructor
(`packages/activemodel/src/model.ts`), because `include()` (`packages/ruby-compat/src/include.ts`)
copies prototype members and cannot install a constructor.

This is not ratified in CLAUDE.md. The honest state is blocked until ruby-compat grows a way to
splice a module's `initialize` into a class's construction (the same gap as
`activerecord-fixture-initialize-prepend-constructor` and `ActiveSupport::Messages::Rotator#initialize`).

## Acceptance criteria

- [ ] ruby-compat's `include()` (or a sibling) can run a module's `initialize` inside the host's construction, in Ruby's ancestor order, and `ActiveModel::API` uses it.
- [ ] `SCOPED_SKIP_GROUPS[14]` is deleted and `api.rb#initialize` is scored.

## Verification

```bash
pnpm parity:api && pnpm parity:api:pins && pnpm vitest run scripts/parity/conventions.test.ts
```

## Owner decision (2026-10-08 blocked-story triage)

There are no `initialize` methods: the chain is written as constructors. The constructor makes the call. `Model`'s constructor becomes `API#initialize`'s body (`api.rb:80-84`), `if (attributes != null) this.assignAttributes(attributes)`, tagged `@inlinedFrom ActiveModel::API#initialize`, and the `@missingRailsCall assign_attributes` receipt at `model.ts:122` is deleted, not made permanent. What is permanent is only that a module has no `initialize` member. The rule, the tag and the parity-script changes are RFC 0186 (`module-initialize-inlined-into-constructors`); this story is carried out there.
