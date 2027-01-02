---
title: "Float() raises when to_f does not give a Float"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: numbers
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`kernelFloat` (`packages/ruby-compat/lib/kernel-float.ts`) returns whatever an
object's `toF` answers. `kernelFloat({ toF: () => "s" })` is `"s"`.

MRI converts through `rb_convert_type_with_id(val, T_FLOAT, "Float", id_to_f)`
(`vendor/ruby/v3.3.11/object.c:3605-3645`), which checks the result's type.
Checked in Ruby 3.3.11, for a class `O` whose `to_f` returns a String:
`Float(O.new)` raises `TypeError: can't convert O to Float (O#to_f gives String)`,
and `Float(O.new, exception: false)` is nil.

## Acceptance criteria

- A `toF` that does not answer a Float raises that `TypeError`, with that message.
- With `{ exception: false }` it answers `null`.
- Cases in `packages/ruby-compat/test/kernel-float.trails.test.ts`.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

For an object whose `to_f` gives `"s"`, Ruby raises `TypeError` ("to_f gives String"). trails answers `"s"`.
