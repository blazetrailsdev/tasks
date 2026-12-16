---
title: "model-type-plugin-registers-gem-class-macros"
status: draft
updated: 2026-12-16
rfc: "0000-twitter-clone-full"
cluster: null
packages: []
deps:
  - devise-model-modules-have-no-public-types
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`bin/trails build` types a model's columns, associations and scopes by walking
the calls in its static block: `packages/activerecord-cli/lib/type-virtualization/walker.ts`
recognises a closed set of call kinds (`hasMany`, `belongsTo`, `scope`, and
Active Storage's `hasOneAttached` / `hasManyAttached`, `walker.ts:3-29`,
`:320-330`), and `synthesize.ts` injects the members each one adds.

A gem port's class macro has no way in. A Devise model calls
`this.devise("confirmable", "lockable", ...)`
(`vendor/devise/v5.0.4/lib/devise/models.rb`, `devise`), which includes one
module per name, but nothing types the members those modules add, so
`examples/twitter-clone/app/models/user.ts` declares them by hand:

    declare static devise: (...modules: string[]) => void;
    declare skipConfirmationBang: () => void;
    declare lockAccessBang: () => Promise<boolean>;

Active Storage's macros are hard-coded in the walker; this story replaces that
shape with a registration a package makes, so the plugin does not grow a
case per gem.

Depends on `devise-model-modules-have-no-public-types`, which exports the
per-module interfaces (`Devise.Models.Confirmable`, `Lockable`, ...) and types
`Base.devise` itself.

## Acceptance criteria

- A package can register a class-level macro with the model type plugin: the
  macro's name and, from its string arguments, the interfaces (by import
  specifier and export name) to merge into the model's instance and static
  sides.
- `@blazetrails/devise` registers `devise`, mapping each module name to the
  interfaces `devise-model-modules-have-no-public-types` exports.
- With type checking on, `examples/twitter-clone/app/models/user.ts` carries no
  Devise `declare` lines, and the example's tests still use
  `skipConfirmationBang` / `lockAccessBang` with their types.
- Active Storage's `hasOneAttached` / `hasManyAttached` move onto the same
  registration, or a follow-up story is filed for them.
