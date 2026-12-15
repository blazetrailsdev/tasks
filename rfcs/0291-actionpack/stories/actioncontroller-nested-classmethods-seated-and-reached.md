---
title: "Seat nested ActionController ClassMethods and reach them from the package entry"
status: draft
updated: 2026-12-15
rfc: "0291-actionpack"
cluster: null
packages: []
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

trails#11475 nested `ActionController::Rescue::ClassMethods`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/rescue.rb`)
and `ActionController::Redirecting::ClassMethods`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/redirecting.rb:36-44`)
inside their module objects (`Rescue = { ClassMethods: { handlerForRescue }, … }`
in `packages/actionpack/lib/action-controller/metal/rescue.ts`; a module-private
`const ClassMethods` in `metal/redirecting.ts`) so the exports ratchet
(`packages/parity/lib/api-compare/lint-unexported.ts`) would not grow. The side
effect: `packages/actionpack/lib/constants.generated.ts` no longer seats either
constant, so `rbModName(Rescue.ClassMethods)` has no Ruby path.

Every other actioncontroller `ClassMethods` (allow-browser, conditional-get,
flash, helpers, live, params-wrapper, rate-limiting, …) is an exported
file-level const that the package entry does not reach. That is the 27-row
`actioncontroller` mark in `packages/actionpack/parity/unexported-mark.json`.
No shape both seats the constant and reaches it from the entry.

## Acceptance criteria

- [ ] Pick one shape for a nested `Module::ClassMethods` that the constants generator seats (Ruby path `ActionController::X::ClassMethods`) and that `lint-unexported.ts` reaches through its host module (for example, by teaching `isSeated`/`reachedThroughHost` that an object-literal member of a reached host is reached).
- [ ] `Rescue::ClassMethods` and `Redirecting::ClassMethods` are seated in `constants.generated.ts` again.
- [ ] The actioncontroller `unexported` mark shrinks by the `ClassMethods` rows the shape reaches (`pnpm parity:api:exports --tighten`).
