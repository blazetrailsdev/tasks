---
title: "rbProcArity ports only the lambda arm of rb_proc_arity, so a block with an optional parameter reports the wrong arity"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rb_proc_arity` (`vendor/ruby/v3.3.11/proc.c:1120-1128`) has two arms:
`(proc->is_lambda ? min == max : max != UNLIMITED_ARGUMENTS) ? min : -min-1`.
ruby-compat's `rbProcArity` (`packages/ruby-compat/lib/method.ts:207`) ports only the
lambda arm. A block passed with `&block` is not a lambda, so an optional parameter
gives a different answer (checked on ruby 3.3.11):

| parameters   | block | lambda (`rbProcArity`) |
| ------------ | ----- | ---------------------- |
| `o, t = nil` | 1     | -2                     |
| `o = nil`    | 0     | -1                     |
| `*a`         | -1    | -1                     |

Two ports take their function from a block:

- `Flipper::Types::Group#call_with_no_context?`
  (`vendor/flipper/v1.5.1/lib/flipper/types/group.rb:33-37`) is `block.arity.abs == 1`.
  trails#11890 open-codes the block arm over `rbIseqMinMaxArity` in
  `isCallWithNoContext` (`packages/flipper/lib/types/group.ts:54-60`).
- `StateMachines::Callback#bound_method`
  (`vendor/state-machines/v0.306.0/lib/state_machines/callback.rb:224-241`) reads
  `block.arity`. `boundMethod` (`packages/state-machines/lib/callback.ts:141-150`) calls
  `rbProcArity(block)`, so a callback block `(transition, extra = null) => …` reports -2
  where Ruby reports 1 (2 after the object is added).

`rbProcArity`'s other callers may receive either kind: `packages/state-machines/lib/eval-helpers.ts:26,55`,
`packages/oauth2/lib/response.ts:96`, `packages/jwt/lib/claims/jwt-id.ts:18`. A JS function does
not record which it was, so the call site has to say. Prior art: `ruby-compat-proc-arity-shared-helper`
(done, trails#11228) added the lambda arm only.

## Acceptance criteria

- ruby-compat answers both arms of `rb_proc_arity`, with the caller able to say that the function is a block; tests cover the three rows above for a block and keep the existing lambda tests.
- `isCallWithNoContext` in `packages/flipper/lib/types/group.ts` reads the arity from ruby-compat and no longer computes it from `rbIseqMinMaxArity`; the flipper tests stay green.
- `boundMethod` in `packages/state-machines/lib/callback.ts` answers the block arity for a function that Ruby receives as a block, with a test for an optional second parameter that fails before the change.
- Each remaining `rbProcArity` caller is read against its Ruby source and uses the arm that applies there.
