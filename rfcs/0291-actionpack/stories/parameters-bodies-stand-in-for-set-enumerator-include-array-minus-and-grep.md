---
title: "Parameters bodies use JS stand-ins for Set, Enumerator#include?, Array#- and grep"
status: draft
updated: 2026-12-07
rfc: "0291-actionpack"
cluster: null
packages: ["actionpack", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Three `ActionController::Parameters` bodies
(`packages/actionpack/lib/action-controller/metal/strong-parameters.ts`) still
spell a Ruby core call with a JS stand-in. Rails is
`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/strong_parameters.rb`.
`has_value?`, the fourth, is converged, and ruby-compat now has every port
needed: `Set` (`packages/ruby-compat/lib/set.ts:32`), `grep` and `filterMap`
(`lib/enumerable.ts:265`, `:350`) and Array difference
(`rb_ary_difference_multi`, `lib/array.ts:1901`). Checked against trails `296bd62ad9` on 2026-12-28.

- `converted_arrays` is `@converted_arrays ||= Set.new`, read with `member?` and
  written with `<<`. trails' `convertedArrays` (`:584`) is a `Hash`, read and
  written at `:748` and `:750`.
- `each_array_element` is `object.grep(Parameters).filter_map(&block)`. trails'
  `eachArrayElement` (`:798`) filters with `instanceof`.
- `unpermitted_keys` is `keys - params.keys - always_permitted_parameters`.
  trails' `unpermittedKeys` (`:838`) chains two `filter` calls.

## Acceptance criteria

- [ ] `convertedArrays` is a ruby-compat `Set`, read with its `member?` port and
      written with its `<<` port.
- [ ] `unpermittedKeys` is Array difference in Rails' order, or the native form
      if CLAUDE.md's native-first rule requires it for string keys.
- [ ] `eachArrayElement`'s Array arm is `grep` followed by `filterMap`.
- [ ] `parity:api:calls`, `parity:api:calls:args` and `parity:api:extra:gate`
      stay green.
