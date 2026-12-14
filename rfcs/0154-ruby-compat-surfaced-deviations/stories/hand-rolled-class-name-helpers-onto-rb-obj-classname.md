---
title: "arel, activemodel, activerecord, actionpack, actionview, activesupport: hand-rolled class-name helpers converge onto rbObjClassname"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["activerecord", "activemodel", "actionpack", "actionview", "activesupport", "arel"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Object#class` interpolated into a message is ruby-compat's `rbObjClassname`
(`rb_obj_classname`, `vendor/ruby/v3.3.11/variable.c:498`). Several ported bodies still
hand-roll it, and each answers `Number` / `Object` / `Date` where Ruby answers `Integer` /
`Hash` / `Time`:

- `packages/arel/lib/visitors/to-sql.ts:26` `constructorName`, used by `UnsupportedVisitError`
  (`vendor/rails/v8.0.2/activerecord/lib/arel/visitors/to_sql.rb:6-10`,
  `"Unsupported argument type: #{object.class.name}"`).
- `packages/activerecord/lib/relation/query-methods.ts:835` `rubyClassNameOf`, used at `:857`
  and `:1981`.
- Three more named helpers: `classNameOf`
  (`packages/actionpack/lib/action-dispatch/http/param-builder.ts:283`), `classNameOf`
  (`packages/actionpack/lib/action-dispatch/request/session.ts:74`) and `nestedTypeName`
  (`packages/activerecord/lib/nested-attributes.ts:232`).
- Inline `value === null ? "NilClass" : …` at `packages/actionview/lib/template/renderable.ts:13`,
  `packages/activesupport/lib/duration.ts:540` and
  `packages/activesupport/lib/core-ext/hash/conversions.ts:113`.

`unify-ruby-class-name-message-helpers` is closed into this story. It adds one site, and one rule:

- `builtinClassName` at `packages/activemodel/lib/naming.ts:261` prints MRI's `rb_builtin_class_name`
  spelling (`nil` / `true` / `false`), not `value.class` (`NilClass`). That port already exists:
  `rbBuiltinClassName` (`packages/ruby-compat/lib/object.ts:2055`). Ruby uses both, so check each
  site's message against what Ruby raises before choosing one.

## Acceptance criteria

- [ ] Each site calls `rbObjClassname` (or `rbModName(rbObjClass(x))` where Rails writes
      `.class.name`).
- [ ] `constructorName`, `rubyClassNameOf`, both `classNameOf` helpers and `nestedTypeName` are deleted.
- [ ] `builtinClassName` is deleted and its callers use the existing `rbBuiltinClassName`. No second port is added.
- [ ] No new row in `eslint/no-ruby-compat-reimplementation-exclude.json`.
- [ ] `pnpm parity:api:calls:args` stays green.
