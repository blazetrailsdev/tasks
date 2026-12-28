---
title: "Association errors and Thor hand-roll what DidYouMean::Correctable now provides"
status: draft
updated: 2026-12-07
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord", "thor"]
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

trails#8619 ported `DidYouMean::Correctable#original_message` and
`#detailed_message` as a `Module`
(`packages/did-you-mean/lib/core-ext/name-error.ts`,
`vendor/ruby/v3.3.11/lib/did_you_mean/core_ext/name_error.rb:5-25`) and included
it into `ActionController::ParameterMissing`. The other Rails includers
still carry stand-ins:

- `AssociationNotFoundError`, `InverseOfAssociationNotFoundError` and
  `HasManyThroughAssociationNotFoundError`
  (`packages/activerecord/lib/associations/errors.ts:41,112,183`) each write
  `detailedMessage(): string { return this.message + formatter().messageFor(this.corrections) }`.
  Rails has `include DidYouMean::Correctable`
  (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/associations/errors.rb:17-18,46-47,87-88`)
  and defines only `corrections`. The hand-written method takes no `highlight:` /
  `did_you_mean:` and does not append the class name `super` appends.
- `corrections` has two spellings: a getter on `ParameterMissing` and the three
  association errors, a method on Thor's errors. The ported
  `Correctable#detailedMessage` reads `this.corrections` as a property;
  `ExceptionWrapper#corrections`
  (`packages/actionpack/lib/action-dispatch/middleware/exception-wrapper.ts:193`)
  reads it as a property too. Ruby calls a method (`name_error.rb:17`).

`port-did-you-mean-correctable-onto-name-error` owns `Correctable#corrections`,
`#spell_checker` and the `correct_error` registry; this story is the includers.

Thor is out of scope. Its own `Correctable` overrides `to_s`
(`vendor/thor/v1.5.0/lib/thor/error.rb:2-12`), so the local one in
`packages/thor/lib/error.ts:12` is the port. Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- The three association errors `include(…, Correctable)` from
  `@blazetrails/did-you-mean` and drop their own `detailedMessage`.
- `corrections` is read the same way by `Correctable`, `ExceptionWrapper#corrections`
  and every class that includes `DidYouMean::Correctable`.
