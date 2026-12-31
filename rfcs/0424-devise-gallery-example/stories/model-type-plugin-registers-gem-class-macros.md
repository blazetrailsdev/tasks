---
title: "model-type-plugin-registers-gem-class-macros"
status: in-progress
updated: 2026-12-31
rfc: "0424-devise-gallery-example"
cluster: null
packages:
  - "activerecord-cli"
  - "devise"
  - "activestorage"
deps:
  - devise-model-modules-have-no-public-types
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12097
claim: "2026-12-31T02:13:13Z"
assignee: "model-type-plugin-registers-gem-class-macros"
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
module per name, and nothing types the members those modules add from the call itself. Once
`devise-model-modules-have-no-public-types` lands,
`examples/twitter-clone/app/models/user.ts` names them with a hand-written
interface merge (`interface User extends Devise.Models.Confirmable, ... {}`)
that repeats the `devise(...)` arguments.

Active Storage's macros are hard-coded in the walker; this story replaces that
shape with a registration a package makes, so the plugin does not grow a
case per gem.

Depends on `devise-model-modules-have-no-public-types`, which exports the
per-module interfaces (`Devise.Models.Confirmable`, `Lockable`, ...) and types
`Base.devise` itself.

## Design

**Discovery.** A package declares its model macros in its own `package.json`:
`"trails": { "modelMacros": "./dist/model-macros.js" }`. The model type plugin,
under `trails build` and in the editor (`ts-plugin`), reads the application's
`package.json` dependencies, as `Bundler.require` does
(`packages/ruby-compat/lib/bundler.ts`), resolves each dependency's
`trails.modelMacros`, and loads it. The module exports, per macro name, a
function from the call's literal arguments (strings, and options objects with
literal values) to what is merged into the model's instance and static sides:

- interfaces, by import specifier and export name, as `devise("confirmable")`
  needs;
- named members, each a name and a type, as `hasOneAttached("avatar")` needs,
  because the member's name comes from the argument.

An argument or option value that is not a literal reaches the function marked
as unknown, so it can leave out only the members that depend on it.

Rejected: a hard-coded list in the plugin (the shape this story removes), and
an app-side config file (every app would repeat what the package knows).

## Acceptance criteria

- The model type plugin discovers `trails.modelMacros` from the application's
  dependencies, under `trails build` and in the editor, and merges the
  interfaces and the named members a registered macro returns for its arguments.
- A test registers a macro that takes a literal options object and names a member
  from it, as `hasPaperTrail({ versions: ... })` does.
- `@blazetrails/devise` registers `devise`, mapping each module name to the
  interfaces `devise-model-modules-have-no-public-types` exports.
- Active Storage's `hasOneAttached` / `hasManyAttached` move onto the same
  registration in this story, and their hard-coded cases leave `walker.ts`.
- With type checking on, `examples/twitter-clone/app/models/user.ts` holds no
  Devise interface merge or `declare` line, and the example's tests still use
  `skipConfirmationBang` / `lockAccessBang` with their types.
- The models of `examples/devise-gallery` hold no Devise interface merge and no
  `declare static` line (`devise-gallery-type-checks` left the interfaces, and the class
  members typed from `Devise.Models.*.ClassMethods`, since a class cannot merge statics from
  an interface). `password: string | null` and similar narrowings an app chooses may stay.
- The playground's checker (`packages/website/playground/src/host/type-check.ts`,
  `virtualizeModels`) reads the same registrations, so its editor still shows no problems in
  the unedited gallery.
