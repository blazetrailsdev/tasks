---
title: "routes-helpers-with-includes-per-subclass"
status: draft
updated: 2026-12-22
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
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

`AbstractController::Railties::RoutesHelpers.with`
(`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/railties/routes_helpers.rb:10-20`)
returns a module whose only method is `inherited(klass)`: each subclass includes its
namespace's `railtie_routes_url_helpers`, or else `routes.url_helpers`. The extended base
class holds no route helper, so nothing ever has to be hidden from a subclass.

`packages/actionpack/lib/abstract-controller/trailties/routes-helpers.ts` wires the
application's helpers onto the base prototype (`with`). For a class inside an isolated
engine, `inherited` then puts a prototype from `isolatedPrototypes` between the class and
the base, which shadows each application route helper with `undefined`. `wiredHelpers` and
`namespacedPrototypes` exist so that `inherited`'s `else` arm can include the application's
helpers again below such a class. Rails has none of the three. Two effects differ:

- `"barUrl" in controller` is true for a helper the isolated class does not have
  (`respondTo` answers false, as Rails does).
- A class the autoloader never loads gets no `inherited` call, so an isolated engine's
  un-autoloaded class still answers the application's helpers.

`_registerAutoloaded` / `runInherited` (`packages/trailties/lib/application/finisher.ts`)
now runs `RoutesHelpers.inherited` for every autoloaded controller and mailer, superclass
first, which is the call site a per-subclass include needs.

Prior art: a deferred include at the subclass's first touch was tried in trails#8295 and
rejected, because `Base.testRoutes` (`actionpack/test/abstract_unit.rb:229-234`) can include
a second url-helpers module first and the order comes out reversed. Story
`with-routes-helpers-answers-the-wired-class-itself` (trails#10167) records that. What is
missing is an `inherited` call for the subclasses the autoloader does not load: framework
controllers, a gem's controllers, and classes a test defines.

## Acceptance criteria

- `RoutesHelpers.with` puts no route helper on the wired class's prototype. `inherited`
  includes the namespace's or the application's url helpers in each subclass, with Rails'
  `if` / `else`.
- `isolatedPrototypes`, `namespacedPrototypes` and `wiredHelpers` are deleted.
- Subclasses the autoloader does not load still get the helpers, and `Base.testRoutes`
  keeps Rails' include order.
- `"barUrl" in controller` is false in an isolated engine's controller.
- A class below a namespaced one that defines a method itself and also includes a module
  defining it runs them in Ruby's order: the class, the module, the url helpers, then the
  superclass. Today the url helpers run before the module (`inherited` in
  `routes-helpers.ts` reseats only a chain whose top method came from a module), and the
  test `inherited seats the url helpers under the modules a class body included` asserts
  that case without its order.
- `isolated engine routes and helpers are isolated to that engine` (`engine.test.ts`) and
  `routes-helpers.trails.test.ts` stay green.
