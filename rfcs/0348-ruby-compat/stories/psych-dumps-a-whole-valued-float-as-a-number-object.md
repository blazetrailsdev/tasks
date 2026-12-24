---
title: "psych-dumps-a-whole-valued-float-as-a-number-object"
status: in-progress
updated: 2026-12-24
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11779
claim: "2026-12-24T01:10:10Z"
assignee: "psych-dumps-a-whole-valued-float-as-a-number-object"
blocked-by: null
closed-reason: null
---

## Context

`Psych.dump` writes a whole-valued Float as `!ruby/object:Number {}`; MRI writes
`1.0`. The value is lost: loading the document does not answer the number.

- A cast Float attribute is boxed when whole: `rbDbl2num`
  (`packages/ruby-compat/lib/numeric.ts:260`) answers `new Number(1)`, and
  `FloatType` (`packages/activemodel/lib/type/float.ts`) returns it.
- `YAMLTree#accept` (`packages/ruby-compat/lib/psych/visitors/yaml-tree.ts:158-213`)
  has no arm for a boxed `Number`. It is a non-plain object, so it reaches
  `visitObject`. `visitFloat` is reached only by a primitive that is not a safe
  integer.
- MRI: `visit_Float`
  (`vendor/ruby/v3.3.11/ext/psych/lib/psych/visitors/yaml_tree.rb:239-248`) emits
  `o.to_s`.

Reproduced on trails `86f4b799f8` with a `NumericData` record whose
`temperature` is `1`: `Psych.dump({ temperature: record.temperature })`.

Found while drafting the paper_trail port, whose default serializer dumps every
attribute of a record as YAML, so any row with a whole float is corrupted.

## Acceptance criteria

- [ ] `Psych.dump(new Number(1))` is MRI's `--- 1.0\n`, and `Psych.safeDump` agrees.
- [ ] `new Number(-0)` dumps as `-0.0`; `NaN` and the infinities still dump as `.nan`,
      `.inf` and `-.inf`, boxed or not.
- [ ] A Float in an Array, as a Hash value and as a Hash key dumps as MRI's does.
- [ ] Loading the document answers a Float: `rbFloatTypeP` is true of it.
- [ ] A test dumps a real record's `float` column holding `1` and reads it back. It
      fails on the baseline.
