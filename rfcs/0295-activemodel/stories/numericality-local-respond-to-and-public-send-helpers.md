---
title: "numericality asks the record respond_to? and public_send, without local helpers"
status: draft
updated: 2027-01-02
rfc: "0295-activemodel"
cluster: null
packages: []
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

Rails' `NumericalityValidator#prepare_value_for_validation` and `#record_attribute_changed_in_place?` dispatch on the record with `respond_to?` and `public_send` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/validations/numericality.rb:122-146`):

```ruby
if record.respond_to?(came_from_user)
  if record.public_send(came_from_user)
    raw_value = record.public_send(:"#{attr_name}_before_type_cast")
  elsif record.respond_to?(:read_attribute)
```

`packages/activemodel/lib/validations/numericality.ts` has two file-private helpers Rails does not: `respondTo(obj, method)`, which is `method in obj`, and `publicSend(obj, method)`, which reads the property and calls it if it is a function. `isRecordAttributeChangedInPlace` uses a third spelling, `typeof r.attributeChangedInPlace === "function"`.

`in` ignores a record's own `isRespondTo`, which `ActiveModel::AttributeMethods` overrides in Rails, so a record that answers an attribute method only through `respond_to?` / `method_missing` takes the wrong arm. `numericality-prepare-value-uses-in-not-respond-to` (trails#7527) put the reads behind these helpers; this removes them.

## Converged shape

`rbObjRespondTo(record, name)` from `@blazetrails/ruby-compat/object` for `respond_to?`, and `rbFSend(record, name)`, which the file already imports, for `public_send`. A fixed name is spelled directly (`docs/porting/dispatch.md`). Branches and order stay as in Rails.

## Acceptance criteria

- [ ] `respondTo` and `publicSend` are deleted from the file, and all four `respond_to?` sites ask the record.
- [ ] A reader that is an accessor and one that is a method both give the value.
- [ ] A test covers a record whose `isRespondTo` answers for the `*BeforeTypeCast` name, and fails on the old code.
- [ ] `parity:api:calls`, `parity:api:calls:args` and `scripts/package-size/measure.ts` pass.
