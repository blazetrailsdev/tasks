---
title: "respond-to-on-a-delegate-class-instance-raises-from-temporal-tag"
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
claim: "2026-12-24T01:10:12Z"
assignee: "respond-to-on-a-delegate-class-instance-raises-from-temporal-tag"
blocked-by: null
closed-reason: null
---

## Context

`rbObjRespondTo` raises on an instance of a `DelegateClass` subclass when asked
for a name neither the class nor its object defines:
`TypeError: self.__getobj__ is not a function`. MRI answers `false`.

- `rbMethodEntry` (`packages/ruby-compat/lib/object.ts:1035-1052`) walks the
  prototype chain and calls `temporalTag(o)` on each prototype.
- `temporalTag` (`packages/ruby-compat/lib/temporal-tag.ts:12-15`) reads
  `o[Symbol.toStringTag]`.
- On the delegate class's prototype that read hits the `method_missing` proxy
  (`packages/ruby-compat/lib/method-missing-proxy.ts:156`), which reads the
  delegate of the receiver. The receiver is the prototype, not an instance, so
  `self.__getobj__` (`packages/ruby-compat/lib/delegate.ts:168`) is not there.

Smallest case: `rbObjRespondTo(new Value(Time.utc(2000)), "encodeWith")`, with
`Value` from `packages/activerecord/lib/type/time.ts:8`
(`ActiveRecord::Type::Time::Value`).

So `Psych.dump` of any Active Record `time` column raises, since `YAMLTree#accept`
opens with `respond_to?(:encode_with)`
(`packages/ruby-compat/lib/psych/visitors/yaml-tree.ts:167`), and so does loading a
document that holds one. Reproduced on trails `86f4b799f8`, isolated and on a
`Topic` record. MRI 3.3.11 dumps the same value as
`!ruby/object:ActiveRecord::Type::Time::Value` with `utc`, `zone` and `time`.

Found while drafting the paper_trail port, whose default serializer dumps every
attribute of a record as YAML.

## Acceptance criteria

- [ ] `rbObjRespondTo` on a `DelegateClass` instance answers `false` for a name
      neither side defines, and `true` for one the object defines.
- [ ] The prototype walk never reads the delegate of a prototype.
- [ ] `Psych.dump` of an `ActiveRecord::Type::Time::Value` over a `Time` and over a
      `TimeWithZone` matches MRI's output, and loading each with the class
      permitted answers an equal value.
- [ ] A test dumps and loads a real record's `time` column. It fails on the baseline.
