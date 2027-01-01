---
title: "Association errors hand-roll what DidYouMean::Correctable now provides"
status: ready
updated: 2027-01-01
rfc: "0491-active-record-answers-what-rails-answers"
cluster: configuration-and-errors
packages: ["activerecord", "did-you-mean"]
deps: []
deps-rfc: []
est-loc: 80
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

All three already spell `corrections` as a getter, which is what the ported
`Correctable#detailedMessage` and `ExceptionWrapper#corrections`
(`packages/actionpack/lib/action-dispatch/middleware/exception-wrapper.ts:193`) read.

`port-did-you-mean-correctable-onto-name-error` ported `Correctable#corrections`,
`#spell_checker` and the `correct_error` registry; this story is the includers.

Thor is out of scope. Its own `Correctable` overrides `to_s`
(`vendor/thor/v1.5.0/lib/thor/error.rb:2-12`), so the local one in
`packages/thor/lib/error.ts:12` is the port. Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- The three association errors `include(…, Correctable)` from
  `@blazetrails/did-you-mean` and drop their own `detailedMessage`.
- `detailedMessage({ highlight, didYouMean })` on each of the three answers what
  `Correctable` answers, covered by a test that fails on the baseline.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The three hand-written `detailedMessage` methods are still in `associations/errors.ts`.
