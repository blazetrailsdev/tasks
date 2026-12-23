---
rfc: "0000-pundit-gem-port"
title: "@blazetrails/pundit: port pundit 2.5.2 (policy-object authorization) to full API and test parity"
status: draft
created: 2026-12-23
updated: 2026-12-23
owner: "@deanmarano"
packages:
  - pundit
  - actionpack
  - ruby-compat
  - trailties
  - trails-tsc
clusters:
  - pundit-framework
  - pundit-core
  - pundit-app
  - pundit-close
related-rfcs:
  - "0291-actionpack"
  - "0348-ruby-compat"
  - "0407-flipper-gem-port"
---

# RFC — `@blazetrails/pundit`: port the pundit gem

## Summary

Port [pundit](https://github.com/varvet/pundit) 2.5.2 (tag `v2.5.2`, SHA
`2d665d67a26f794987df926e49676948fe115289`, the latest release on 2026-12-23,
MIT) to a new published package, `@blazetrails/pundit`. Pundit is an
authorization library for Rails: each model has a plain policy class, a
controller calls `authorize`, and a policy scope limits which records a user
sees.

The target is 100% on `parity:api` and all 155 upstream examples, with no
exclusions. The work is 11 stories, about 3,500 estimated lines. Four of them fix
trails itself: porting Pundit as it stands would let some authorization
mistakes pass silently.

## Motivation

- **trails has no authorization library.** `packages/` has authentication
  (devise, warden, omniauth) and nothing that decides what a signed-in user may
  do. No RFC mentions pundit.
- **It is widely used.** RubyGems counted 120.7M downloads on 2026-12-23. A
  Rails app that uses it cannot move to trails without rewriting its policies.
- **It is small.** Lines exclude blanks and comments.

| Part                             | Ruby lines | Examples |
| -------------------------------- | ---------: | -------: |
| `lib/pundit.rb`, `lib/pundit/**` |        436 |        — |
| `lib/generators/**/*.rb`         |         41 |        — |
| `spec/pundit_spec.rb`            |        386 |       73 |
| `spec/authorization_spec.rb`     |        265 |       45 |
| `spec/policy_finder_spec.rb`     |        146 |       22 |
| `spec/rspec_dsl_spec.rb`         |         67 |        7 |
| `spec/policies/`                 |         38 |        5 |
| `spec/generators_spec.rb`        |         34 |        2 |
| `spec/pundit/helper_spec.rb`     |         13 |        1 |
| Other spec support               |        421 |        — |

**The pin is healthy.** The whole suite ran with Rails 8.1.4.1 on ruby 3.3.11:
155 examples, 0 failures. Some spec files fail when run alone, because 2.5.2
does not require `Object#blank?`. That is a Ruby load-order fault and has no
counterpart in trails.

## Design

### 1. Source and package

`vendor/sources.ts` gets `pundit`, `ref: "v2.5.2"`, `libPath: "lib/pundit"`,
`libEntryFile: "lib/pundit.rb"`, `extraLibPaths: ["lib/./generators"]`,
`testPath: "spec"`. Pundit is not in Rails' `Gemfile.lock`, so this RFC is the
pin's authority.

`@blazetrails/pundit` requires activesupport and ruby-compat, as the gem
requires only activesupport. The generators and the trailtie need
`@blazetrails/trailties` and the test matchers need `vitest`; both are optional
peers that the root entry does not import. The matchers are at
`@blazetrails/pundit/rspec`, the gem's own path.

### 2. Names

| Ruby                                       | trails                                                 |
| ------------------------------------------ | ------------------------------------------------------ |
| `def update?` on a policy                  | `isUpdate()`                                           |
| `authorize(post, :update?)`                | `await this.authorize(post, "isUpdate")`               |
| `authorize(post)` in the `nextStep` action | asks `isNextStep`                                      |
| `permitted_attributes_for_revise`          | `permittedAttributesForRevise`                         |
| `policy(post).edit?`                       | `await policy(post).isEdit()`                          |
| `Pundit.policy!`, `Pundit.policy_scope!`   | `Pundit.policyBang`, `Pundit.policyScopeBang`          |
| `:publication`, `[:project, post]`         | `":publication"`, `[":project", post]`                 |
| `class Scope < ApplicationPolicy::Scope`   | `static Scope = class extends ApplicationPolicy.Scope` |
| `def self.policy_class` on a model         | `static get policyClass()`                             |

- The default query is always `is` plus the action name. No second spelling is
  tried, so a missing predicate raises `NoMethodError` and access is refused.
- A symbol keeps its colon because `PolicyFinder` treats a Symbol and a String
  differently. This is the settled rule in trails' `CLAUDE.md`.
- `NotAuthorizedError#query` and its message use the trails name:
  `not allowed to PostPolicy#isDestroy this Post`.

### 3. Permission checks are async

A trails policy often has to await something: `record.user` can load an
association. A promise is truthy, so a direct port of
`raise ... unless policy.public_send(query)` would **authorize everyone** as
soon as a predicate became async.

- `authorize` and `permittedAttributes` always return a promise and await the
  policy's answer. A predicate may return a boolean or a promise of one. Only
  `null`, `undefined` and `false` refuse, as in Ruby.
- `verifyAuthorized`, `verifyPolicyScoped`, the `skip*` methods, `policy`,
  `policyScope` and `punditResetBang` stay synchronous.
- The generated `ApplicationPolicy` declares every predicate `async`.
- The policy class is found by name at run time, so TypeScript cannot infer it from
  the record. `policy` therefore has this type, in controllers and views:

  ```ts
  interface Policy {
    [query: `is${string}`]: () => Promise<boolean>;
  }
  policy<P = Policy>(record: unknown): P;
  ```

  TypeScript then rejects `if (policy(post).isEdit())` (TS2801). Checked: it does
  **not** reject it when the type is `boolean | Promise<boolean>` or `any`, and it
  never rejects the negated form.

- That type has a cost. A misspelled predicate compiles and fails at run time,
  and any other member needs the class: `policy<PostPolicy>(post).user`. Naming the
  class also checks spelling.
- So lint has to cover the rest in TypeScript files: a negated check, and an
  `authorize` call that
  nobody awaits, which would let the action carry on.
  `generated-app-lints-unawaited-promises` turns on `no-floating-promises` and
  `no-misused-promises` in new apps. Flipper (RFC 0407) needs the same rules.
- **Views need their own check.** ESLint reads neither `.tse` files nor
  `.trails/`, so `<% if (!policy(post).isEdit()) { %>` would never render and
  nothing would say so. Compiled views are type-checked as part of the
  app's `tsconfig.json`, both by `trails build` and by a new app's `build` script
  (`trails-tsc`). `views-reject-a-promise-used-as-a-condition` makes both report it.

### 4. Relations must not be loaded by accident

An ActiveRecord relation in trails has a `then` method, and returning one from an
`async` function runs its query and returns an array. Checked against the
built packages.

- `policyScope` is not `async`. It returns exactly what `resolve()` returned.
- `authorize(relation)` returns the relation through `stripThenable`, trails'
  existing answer to this problem.
- An app's `resolve()` must not be `async` either. The generated template and the
  README say so.

### 5. Controller methods must not become actions

In Ruby, `Pundit::Authorization` declares its methods `protected`, so Rails never
treats them as actions. trails has no runtime `protected`. Checked: after
`include(ApplicationController, module)`, `actionMethods()` lists `authorize`,
`policyScope` and `skipAuthorization`, even when the module declares them in
`defineModule`'s protected section. A route with a dynamic `:action` segment
could then call them.

`action-methods-skip-protected-module-methods` makes `actionMethods()` leave out
names that an included module declares protected or private. `defineModule`
already records them. An override in a controller **stays excluded**. Overriding
`punditUser` is documented Pundit usage, normally under `private`, and trails
cannot see at run time whether an override is private. The cost is that a
controller which includes Pundit cannot have an action named `authorize` or
`policies`: it gets `ActionNotFound`, where Rails would run it.

### 6. Finding policies

`PolicyFinder` ports as written on `safeConstantize`. Lookup is synchronous
because trails loads all app code at boot, `app/policies` included.

- **`Scope` has the wrong name.** `rbModName(PostPolicy.Scope)` answers `Scope`,
  where Ruby answers `PostPolicy::Scope`. Two error messages and upstream's
  specs depend on it. `static-nested-classes-take-their-owners-path` fixes
  this in ruby-compat for every nested class.
- **Anonymous policy classes** have no `Scope` to look up by name, so
  `policy_scope!` raises `NotDefinedError`, as in Ruby.

### 7. A policy with the wrong constructor

Ruby raises `ArgumentError` when a policy does not accept two arguments, and
Pundit turns that into `InvalidConstructorError`. JS ignores extra arguments, so
the policy would run with no user. The port reads `length` along the class
chain:

- More than two required parameters raises before the constructor runs.
- No class in the chain naming a required parameter raises after it returns, so
  an error from the constructor itself still wins. `NilClassPolicy::Scope`
  relies on that.
- An `ArgumentError` raised inside the constructor converts, as in Ruby.

Three limits follow. `constructor(user)` is accepted, because JS cannot tell it
from `constructor(user, record = null)`. A policy whose chain has only optional or
rest parameters is refused, though Ruby accepts it. So is `constructor(user,
record, options?)`, because TypeScript erases the `?` and `length` is 3; `options
= {}` works.

### 8. The policy cache

`policies` and `policyScopes` are ruby-compat `Hash`es, because a record, `nil` or an
array can be the key. Checked: two loads of one row share a key, and using a
relation as a key does not run its query. `Pundit.authorize(..., { cache })`
accepts any object with `get` and `set`.

### 9. RSpec support, on Vitest

`permit` is ported as an object with RSpec's matcher protocol: `matches`,
`doesNotMatch`, both failure messages and `description`. A thin `toPermit`
matcher wraps it for Vitest. This keeps all 12 examples portable, including
those about message text.

```ts
describe("PostPolicy", () => {
  permissions("isUpdate", "isEdit", () => {
    it("allows the author", async () => {
      await expect(PostPolicy).toPermit(author, post);
    });
  });
});
```

`permissions` calls `describe(description, metadata, block)` on its host, as
upstream does, with `{ permissions, caller, focus }` as the metadata. Upstream's
first two DSL examples pass a fake host and assert those arguments; they port the
same way. The real host opens a Vitest `describe` (`describe.only` for focus) and
records the metadata for each test under its `currentTestName`, which the matcher
reads back. Checked on Vitest 3.2.4 for nested and concurrent tests.

`.not.toPermit` passes only when **every** listed permission is refused. Vitest's
own negation would pass when just one is, so the matcher reads `isNot`.

### 10. Generators and trailtie

`pundit:install`, `pundit:policy`, `test-unit:policy` and `rspec:policy` are all
ported. `pundit:policy` runs the app's test framework generator through
`hookFor`. `rspec:policy` writes a spec that uses `permissions`; it runs only when
asked for by name or when the app sets that framework. The trailtie registers
`app/policies` and `test/policies` with `trails stats`.

## Non-goals

- **Unreleased upstream changes.** `main` adds `expected_attributes` for
  `params.expect`, renames `policies` to `pundit_policies` and fixes `param_key`
  for symbols. They arrive with a version bump once 2.6.0 ships.
- **Pundit's RuboCop configuration** (`config/rubocop-rspec.yml`): RuboCop has no
  trails counterpart.
- **SimpleCov setup in the specs:** coverage tooling for the gem's own CI.
- **Other authorization gems** (cancancan, action_policy).

## Alternatives considered

- **Use a JS authorization library** (CASL and similar). Rejected: a Rails app
  could not bring its policy classes.
- **Return a promise from `authorize` only when the predicate does.** A forgotten
  `await` would then still refuse access for a synchronous predicate. Rejected:
  making one predicate async later would silently open every call site that had
  forgotten it. With a constant promise, the first test of a refusal fails.
- **Prefix the controller methods with `_`.** That is trails' rule for an app's own
  helpers. Rejected here: `authorize` and `policyScope` are Pundit's public API.
- **Leave out the RSpec and `rspec:policy` parts.** Rejected: that is 12 of
  the 155 examples, and policy tests are a main reason people like Pundit.

## Rollout

| Phase | Story                                          | Scope                                              | est-loc | Examples |
| ----: | ---------------------------------------------- | -------------------------------------------------- | ------: | -------: |
|     1 | `pundit-package-setup`                         | Vendor pin, package, version, errors, cache stores |     350 |        — |
|     1 | `action-methods-skip-protected-module-methods` | actionpack: § 5                                    |     120 |        — |
|     1 | `static-nested-classes-take-their-owners-path` | ruby-compat: § 6                                   |     150 |        — |
|     1 | `generated-app-lints-unawaited-promises`       | trailties: § 3                                     |     120 |        — |
|     1 | `views-reject-a-promise-used-as-a-condition`   | trails-tsc: § 3                                    |     200 |        — |
|     2 | `pundit-policy-finder`                         | `PolicyFinder`, the spec models and policies       |     600 |       22 |
|     3 | `pundit-context-and-entry`                     | `Context`, the `Pundit` module                     |     650 |       73 |
|     4 | `pundit-authorization`                         | `Authorization`, `Helper`                          |     550 |       46 |
|     4 | `pundit-rspec-matchers`                        | `permit`, `permissions`, `PolicyExampleGroup`      |     350 |       12 |
|     5 | `pundit-generators-and-trailtie`               | Four generators, `Trailtie`                        |     300 |        2 |
|     6 | `pundit-parity-closeout`                       | Real-app test, README, final parity                |     150 |        — |

The five phase 1 stories are independent. The four framework fixes are useful
without Pundit.

## Verification

- `pnpm parity:api --package pundit` at 100%, with no `unportedFiles` row.
- `pnpm parity:test --package pundit` at 155 of 155, with no skips.
- In a real trails app with a dynamic `:action` route: an async predicate that
  answers `false` gives a 403, `authorize` cannot be called as an action, and
  `policyScope(Post)` returns a relation that can still be chained.

## Open questions

These are for the operator, before the RFC goes `active`.

1. **May `actionMethods()` read a module's protected section?**
   `docs/porting/visibility.md` rules out a general runtime record of
   visibility, but keeps `defineModule`'s for bodies that list
   `public_instance_methods`, which `action_methods` does. Recommendation: yes,
   with an override of such a name excluded too (§ 5). Otherwise Pundit needs its
   own exclusion list in actionpack.
2. **Should every new trails app get the two promise lint rules?** They need type
   information, so linting gets slower. Recommendation: yes. The alternative is
   for `pundit:install` to print the instruction, which is easy to miss. Views are
   covered separately, at build time, and add no lint cost.
3. **Is the constructor check in § 7 acceptable?** It refuses a policy whose
   constructors take only optional or rest parameters, and one with a third
   parameter marked `?`. Recommendation: yes; it
   fails closed and the message names the class.

## Changelog

- 2026-12-23: initial RFC
