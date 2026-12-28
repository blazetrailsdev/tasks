---
title: "numericality NUMBER_CHECKS dispatches through a registry, not a send predicate arm"
status: draft
updated: 2026-12-07
rfc: "0295-activemodel"
cluster: null
packages: ["activemodel", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Triaged under `triage-send-name-guessing-stories-against-the-direct-call-rule`:
this story originally asked `sendInternal` (`packages/ruby-compat/lib/object.ts`)
to look every `foo?` up under its `isFoo` spelling. CLAUDE.md § "A dispatch by
name is spelled directly (`send`, `public_send`)" (ruled 2026-10-20) forbids
widening the name guessing to make a call site work, so the story is rewritten
as the call-site convergence of the one Rails body that motivated it.
Absorbs `rb-f-send-finds-a-predicate-under-either-spelling` (closed as a
duplicate). Whether the general `?` arm survives is decided by 0194
`delete-send-name-guessing-arms`.

`NumericalityValidator#validate_each`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/validations/numericality.rb:14,50-51`)
is `unless value.to_i.public_send(NUMBER_CHECKS[option])` over the closed table
`NUMBER_CHECKS = { odd: :odd?, even: :even? }`. The port
(`packages/activemodel/lib/validations/numericality.ts:87`, table at `:117`) keeps
the Ruby symbols (`":odd?"`, `":even?"`) and sends them through `rbFSend`, which
only works because `packages/ruby-compat/lib/object.ts` carries `isOdd` / `isEven`
arms for an Integer receiver (`:897-898`, `:960`, `:1891`). Checked against trails `296bd62ad9` on 2026-12-28.

`delete-send-name-guessing-arms` landed as trails#9326. It recorded
`numericality.ts` as the only caller that reaches the `odd?` / `even?` arm, so
the arm goes with this call site.

The name set is closed (`rb_int_odd_p` / `rb_int_even_p`,
`vendor/ruby/v3.3.11/numeric.c:3564,3588`), so the first fallback in
`docs/porting/dispatch.md` applies: a module-private registry from the
Ruby-visible name to a typed function.

## Acceptance criteria

- [ ] `numericality.ts` dispatches `NUMBER_CHECKS[option]` through a
      module-private registry mapping `odd?` / `even?` to ruby-compat's Integer
      predicates (exported at their `is…` names with MRI citations if they are
      not already), called on `toI(value)`; no `rbFSend` for it.
- [ ] The `isOdd` / `isEven` arms in `object.ts` and their JSDoc are deleted.
- [ ] The numericality odd/even tests stay green; `pnpm parity:api:sends`,
      `parity:api:calls` and `parity:api:extra:gate` are green.
