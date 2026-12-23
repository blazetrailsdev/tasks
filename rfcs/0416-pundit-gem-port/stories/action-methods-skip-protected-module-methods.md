---
title: "actionpack: actionMethods() leaves out the protected and private methods of an included module"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-framework
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:13Z"
assignee: "action-methods-skip-protected-module-methods"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5 and Open question 1. Rails' `action_methods` is
`public_instance_methods(true) - internal_methods`
(`vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/base.rb:77-108`), so a
`protected` method of an included module is never an action.

In trails, `include()` copies the method onto the controller's prototype and
`actionMethods()` (`packages/actionpack/lib/abstract-controller/base.ts`) lists it.
Reproduced at trails `86f4b799f8`:

```ts
const Mod = defineModule({}, { authorize() {}, skipAuthorization() {} });
class App extends Base {}
include(App, Mod);
class Posts extends App {
  show() {}
}
Posts.actionMethods(); // show, authorize, skipAuthorization
```

`defineModule` already records the sections under `moduleVisibility`
(`packages/ruby-compat/lib/include.ts`). `publicInstanceMethods` has the same gap,
because it does not read the record once the module is included in a class.

## Acceptance criteria

- [ ] `actionMethods()` and `isAvailableAction()` leave out a name that an included
      module declares protected or private, also in a subclass and for a module
      extended with `Concern`.
- [ ] A public method of an included module is still an action.
- [ ] An override of such a name in a controller stays excluded. Tests override
      `punditUser` plainly, with `protected` and in a subclass, and
      `GET /posts/punditUser` finds no action each time.
- [ ] The cost is documented: an action cannot share a name with a protected
      method of an included module, though Rails allows it.
- [ ] A request test with a dynamic `:action` segment gets `ActionNotFound` for a
      protected module method.
- [ ] Decide in the PR whether the fix belongs in `publicInstanceMethods`, which
      Action Cable's `action_methods` also reads.
- [ ] `packages/actionpack/CLAUDE.md`, "An action's name is its method's name",
      describes the rule.
