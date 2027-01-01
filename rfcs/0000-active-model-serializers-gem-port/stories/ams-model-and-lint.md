---
title: "ActiveModelSerializers::Model and the lint tests"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: core
packages: ["active-model-serializers"]
deps: ["ams-package-setup"]
deps-rfc: []
est-loc: 340
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Model` is a base class for plain objects that serializers can read. Most of the gem's tests use
it. `Lint::Tests` is a module of 11 tests that checks that an object can be serialized.

- `derive_attributes_from_names_and_fix_accessors` prepends a module whose `included` hook runs
  `attributes :id`. Ruby does not run `included` for a prepend, so `:id` is not added: a class that
  calls it and then `attributes :name` has `[:name]` (checked on 0.10.16).
- `updated_at` falls back to the modification time of the gem's own file. Where there is no file
  system, answer the time the module was loaded.
- The lint tests read `method(:x).arity`. `Function.length` cannot express `-1` or `-2`
  (docs/porting/runtime-facts.md), so those assertions check what the language can express.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model_serializers/`:

- `model.rb` (55 lines)

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/`:

- `lint.rb` (65 lines)

`vendor/active_model_serializers/v0.10.16/test/active_model_serializers/`:

- `model_test.rb` (109 lines, 5 tests)

`vendor/active_model_serializers/v0.10.16/test/`:

- `lint_test.rb` (36 lines)
- `poro_test.rb` (7 lines)

## Acceptance criteria

- [ ] A subclass's `attributes` does not change its parent's `attributeNames`.
- [ ] `Lint.Tests` can be run by an app against its own object, and its use is type-checked.
- [ ] Every test above is ported under its upstream name and passes, less any this story leaves for a later one.
