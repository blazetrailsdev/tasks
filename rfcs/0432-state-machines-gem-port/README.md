---
rfc: "0432-state-machines-gem-port"
title: "@blazetrails/state-machines: port the state_machines gems (core, ActiveModel, ActiveRecord, audit trail, matchers, Graphviz)"
status: active
created: 2026-12-24
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - state-machines
  - state-machines-activemodel
  - state-machines-activerecord
  - state-machines-audit-trail
  - state-machines-diagram
  - state-machines-graphviz
  - vitest-matchers
  - activemodel
  - activerecord
  - activerecord-cli
clusters:
  - state-machines-setup
  - state-machines-core
  - state-machines-core-specs
  - state-machines-activemodel
  - state-machines-activerecord
  - state-machines-audit-trail
  - state-machines-tools
  - state-machines-close
related-rfcs:
  - "0348-ruby-compat"
  - "0407-flipper-gem-port"
  - "0415-paper-trail-gem-port"
---

# RFC 0432 — `@blazetrails/state-machines`: port the state_machines gems

## Summary

Port the six [state-machines](https://github.com/state-machines) gems to trails. A
model declares its states and events in one block, and gets a method for each event
(`await order.ship()`), guards, transition callbacks, validation errors, query scopes
and a transaction around every change. The other gems log each transition to a table,
test a machine, and draw it.

The whole port is 59 stories, about 35,800 estimated lines, most of them tests. The
first useful result, an Active Record model whose events save, validate and run
callbacks, takes 12 of those stories, about 6,700 lines.

## Motivation

A trails app has no state machine library, and a Rails app that uses this one cannot
move without rewriting its models. `grep -rliE "state_machine|statesman|aasm" rfcs archive`
finds nothing, and trails has no package or vendor entry for any of these gems.

Pins are the latest releases on 2026-12-24. Lib lines leave out comments and blanks.
Tests are what upstream's own suite reports on ruby 4.0.5 with Rails 8.1.4.1.

| Gem                           | Pin       | Commit       |  Lib lines |     Tests | Result on ruby 4.0.5       |
| ----------------------------- | --------- | ------------ | ---------: | --------: | -------------------------- |
| `state_machines`              | `0.306.0` | `8c225ad3ab` |      3,125 |     2,265 | all pass                   |
| `state_machines-activemodel`  | `0.300.0` | `927165ec21` |        132 |       127 | all pass                   |
| `state_machines-activerecord` | `0.305.0` | `b29dc5d2b8` |        810 |       495 | all pass (SQLite only)     |
| `state_machines-audit_trail`  | `4.1.0`   | `1edf1faa17` |        463 |       114 | all pass                   |
| `state_machines-rspec`        | `0.6.0`   | `52b924974e` |        372 |       133 | all pass, 5 marked pending |
| `state_machines-graphviz`     | `0.3.0`   | `22a0b3cbe2` |        178 |        64 | 32 pass, 32 need `dot`     |
| `state_machines-diagram`      | `0.4.0`   | `3569b1fcef` | 283 of 606 | 41 of 111 | all pass                   |
| `diagram`                     | `0.4.0`   | `a3997f1d6f` |        224 |         5 | all pass                   |

The last two were not asked for; Graphviz needs parts of them, and the counts are for those
parts. All eight are MIT. Three things about them shape this RFC:

- **`state_machines-graphviz` needs three more gems.** `state_machines-diagram` does
  most of its work, on top of `diagram`. `ruby-graphviz` is **GPL-2.0**, and trails is MIT,
  so its code cannot be ported (Design § 9).
- **The five active gems require ruby 4.0**, and trails mirrors 3.3.11. Every file in all
  of them still parses under 3.3.11 (`ruby -c`), so the parity extractor can read them.
- **`state_machines-rspec` was last released in 2019**, but works with today's core.

The 32 Graphviz errors are all "GraphViz not installed": the machine used has no `dot`.

## Design

trails citations are at `6a0c8f1396` (trails `main` on 2026-12-24).

### 1. Packages

Each gem has its own repository and version, so each gets its own vendor entry and its
own package, as the devise extensions do. An app installs only what it uses.

| Gem                           | trails                                                    |
| ----------------------------- | --------------------------------------------------------- |
| `state_machines`              | `@blazetrails/state-machines`                             |
| `state_machines-activemodel`  | `@blazetrails/state-machines-activemodel`                 |
| `state_machines-activerecord` | `@blazetrails/state-machines-activerecord`                |
| `state_machines-audit_trail`  | `@blazetrails/state-machines-audit-trail`                 |
| `state_machines-graphviz`     | `@blazetrails/state-machines-graphviz`                    |
| `state_machines-diagram`      | `@blazetrails/state-machines-diagram` (four files, § 9)   |
| `state_machines-rspec`        | `@blazetrails/vitest-matchers/state-machines-rspec` (§ 8) |

The core depends only on `ruby-compat` and `did-you-mean`, which ship with Ruby. Importing an integration registers it, as
requiring the gem does.

### 2. What a model looks like

```ts
class Vehicle extends ApplicationRecord {
  static {
    this.stateMachine({ initial: "parked" }, (machine) => {
      const { any } = machine;
      machine.beforeTransition({ from: "parked", to: any.except("parked") }, "putOnSeatbelt");
      machine.afterTransition({ on: "park" }, (vehicle) => vehicle.logParked());

      machine.event("ignite", (event) => {
        event.transition({ parked: "idling" }, { if: "isSeatbeltOn" });
      });
      machine.event("park", (event) => {
        event.transition({ from: ["idling", "first_gear"], to: "parked" });
      });

      machine.state("first_gear", (state) => {
        state.validates("seatbeltOn", { presence: true });
        state.defineMethod("speed", () => 10);
      });
    });
  }
}

await vehicle.ignite(); // true, or false when refused
await vehicle.igniteBang(); // raises InvalidTransition when refused
await vehicle.canPark();
vehicle.isParked(); // and isFirstGear()
```

- **State and event names keep their Ruby spelling**, because they are data: a state name is
  stored in the column, and event names are in transition tables and forms. `first_gear`
  stays `first_gear`, so existing rows still match. Only the generated methods are camelCase
  (`isFirstGear`, `shiftUp`).
- **Blocks take the receiver as an argument**, where Ruby uses `instance_eval`.
- **Matcher keys.** Ruby writes `any => :parked` and `[:a, :b] => :c`. A JS object key is a
  string, so those use upstream's own explicit form, `{ from, to }`. A `Map` also works,
  for one call that lists several such pairs. `any - :parked` is upstream's alias,
  `any.except("parked")`.
- **`transition` takes its conditions as a second argument.** In Ruby one hash holds both
  the `from => to` pairs and `if:`. In TypeScript that would make a state named `if` or
  `on` ambiguous, and could not be typed. The one-hash form is not offered.
- **A string names a method.** In Ruby `if: :paid?` calls a method and `if: "paid?"`
  evaluates source code. JS cannot evaluate Ruby, so the second meaning is dropped
  (Non-goals) and a plain string is free to mean the first, as in trails' own callbacks.
- **State bodies.** Ruby puts `def speed` inside the state block. The port uses
  `defineMethod`, which is Ruby's own `define_method`. Anything else called on the state,
  such as `validates`, is forwarded to the model by `StateContext#method_missing`, which
  becomes a Proxy and a row in `docs/method-missing-definers.md`.

### 3. What is async

`save` is async, and it runs inside every transition, so firing an event is async:
`ignite()`, `igniteBang()`, `fireStateEvent`, `fireEvents`, `Transition#perform` and
`runCallbacks`.

**Guards are awaited too.** A guard often asks the database (`if: "hasStock"`), and an
unawaited promise is truthy, so a guard that was not awaited would let every transition
through. Everything that evaluates a guard is therefore async: `canIgnite()`,
`igniteTransition()`, `stateEvents()`, `stateTransitions()` and `statePaths()`. This is
the rule flipper and paper_trail follow. Conditions are awaited in order and stop at the
first failure, never with `Promise.all`.

A forgotten `await` on `canIgnite()` would always read as true. TypeScript rejects
`if (vehicle.canIgnite())`, and `trails-tsc` also rejects `!vehicle.canIgnite()`
(`packages/activerecord-cli/lib/tsc-wrapper/promise-conditions.ts`). The README opens with this.

**These stay synchronous:** `isParked()`, `stateName`, `humanStateName`, `igniteRefusal`,
the scopes, and everything a constructor runs. A dynamic `initial` or a state's `if`
matcher that answers a promise raises an error, because a constructor cannot await it.

### 4. Two events at once on one record

Core 0.306 stops two threads from moving one record at the same time. The first claims the
attribute; the second is refused with `:contended`
(`lib/state_machines/transition_claim.rb`). An event fired from inside a callback of the
first is allowed, because it finds the claim's owner in `Fiber[:state_machines_transition_owner]`.

In trails the same clash needs no threads:

```ts
await Promise.all([vehicle.ignite(), vehicle.park()]);
```

Both run on one Fiber. Ported literally, `park` would find `ignite`'s owner, be taken for a
nested event, and run alongside it. So the owner is set inside ruby-compat's `Fiber.fork`
(`packages/ruby-compat/lib/fiber.ts:120`), which only the code inside that call can see.
`park` then finds no owner and is refused, as a second thread is in Ruby.

`Thread.current[:state_machines_running_actions]`, a stack pushed and popped around the
save, needs the same treatment. Both follow trails' ratified rule, "A thread-local block
stack forks per async block" (`docs/porting/promises.md`).

### 5. Setting the initial state

Upstream overrides `initialize` on the model when the machine is declared. A JS constructor
cannot be replaced from outside, so each kind of class gets its own answer:

- **Models** (`ActiveRecord::Base`, `ActiveModel::Model`). The body is inlined into their
  constructors under `@inlinedFrom`, guarded so that a class with no machine skips it.
  Devise already does this: `Base`'s constructor carries
  `Devise::Models::Confirmable#initialize` (`packages/activerecord/lib/base.ts:1200-1260`). The
  position matters: after the attributes are assigned and **before** the caller's
  `new Vehicle({}, block)` block runs. An `after_initialize` callback would run too late
  and could overwrite a state that block had set.
- **Other classes** call `this.initializeStateMachines()` in their own constructor. That is
  upstream's method for a class whose `initialize` does not call `super`.

Loading a row goes through `initWithAttributes`, an ordinary method, and needs nothing new.

### 6. Generated methods and their types

- **Methods.** Upstream puts them in a module so that a model can define its own `ignite`
  and call `super`. trails has a rule for a module with one owner: write each method onto
  the class's prototype, skip a name the class already defines, and seat `super` with
  `rbSeatSuper` (`docs/porting/modules.md`, "One owner: write-through"). The `save` hook uses
  the same path, so a model's own `save` still wraps the machine's.
- **Types.** Method names come from the machine, so TypeScript cannot see them. The core
  exports a mapped type that spells them all out from the state and event names:

  ```ts
  interface Vehicle extends StateMachineMethods<{ state: "parked" | "idling"; event: "ignite" }> {}
  ```

  For Active Record models, `trails-tsc` can write that line itself, as it does for `enum`
  and `scope` (`packages/activerecord-cli/lib/type-virtualization/`). That is a separate story, and
  nothing else depends on it.

### 7. Active Record

- **Save, transactions, scopes.** `around_save` wraps `save` and `saveBang`. The transition
  runs in `transaction`, and a refused one raises `ActiveRecord::Rollback`. `withState` and
  `withoutState` are ordinary relations.
- **Integer columns.** On an integer column upstream registers a type that maps state names
  to numbers, and it reads the column's type while the class body runs. trails may not have
  loaded the schema by then (`packages/activerecord/CLAUDE.md`, "Schema reflection peeks at
  a warm cache"). So the port uses `decorateAttributes`, which runs when the schema loads.
  `enum` does the same (`packages/activerecord/lib/enum.ts:243`). The "different default"
  warning moves to the same moment.
- **Rails enums on the same column.** Upstream decides whether a method came from `enum` by
  the file it was defined in (`source_location`). JS has no such record, so the port asks
  the model's `definedEnums`.
- **`directAssignment: "deny"`** makes `vehicle.state = "idling"` raise. It wraps
  `writeAttribute`, `_writeAttribute`, `becomes`, `reload`, `dup` and the persistence methods.
  Reads and writes stay synchronous, so it ports line by line.
- **`afterCommit: true`** on a callback uses `Base.currentTransaction().afterCommit`.
- The package joins the SQL lanes. Upstream runs SQLite only, so a failure on PostgreSQL or
  MariaDB is a finding to file, not a reason to change the port.

### 8. Audit trail and matchers

**Audit trail.** `machine.auditTrail()` writes a row for each transition, in the same
transaction as the save. It hooks four internal methods (`createOrUpdate`,
`forgetAttributeAssignments`, `restoreTransactionRecordState`, `reload`) and keeps its
journal on the record's attribute set, so a retry after a rollback writes the row again.
trails calls the third as a bare function, which a model cannot override
(`packages/activerecord/lib/transactions.ts:275`), so that is fixed first. An existing Rails
app's transition tables work unchanged. The generator is `state-machines:audit-trail`.

**Matchers.** trails has no RSpec. The gem's matchers become Vitest matchers with the same
names and failure messages, plus Vitest's usual `to` (`toHandleEvents`, `toRejectEvents`,
`toHaveStates`, `toRejectStates`, `toTransitionFrom`). They go in
`@blazetrails/vitest-matchers`, where the `i18n-spec` gem's matchers already live, and need no
dependency: they only call methods on the object under test.

The core also ships 26 Minitest assertions (`assert_sm_transition` and others) in
`state_machines/test_helper`. Those are ported as `@blazetrails/state-machines/test-helper`.

### 9. Graphviz, without GPL code

`StateMachines::Graph` subclasses `GraphViz` from `ruby-graphviz`. It uses very little of it:
create a graph, add nodes and edges with attributes, read an attribute back, and write a
file by running `dot`.

The port replaces that parent class with [`ts-graphviz`](https://www.npmjs.com/package/ts-graphviz)
(MIT), which builds a graph and prints DOT. `output` then runs `dot`, as the Ruby gem does,
so an app needs Graphviz installed in both. **`ruby-graphviz` is not vendored, and whoever
writes this must not read its source.** The upstream tests, which are MIT, define the
behaviour.

The renderer takes states, labels and edges from `state_machines-diagram`. Only the four files
it uses are ported: `builder`, `introspection`, `labels` and `conditions`, 283 of 606 lines. The
builder also needs `StateDiagram` from the `diagram` gem. Its six files are vendored, ported into
the same package and compared like the rest: `state_diagram`, `base`, `check`, `element`,
`elements/state` and `elements/transition` (224 lines).

The rake task is `state-machines:draw`.

## Non-goals

- **Ruby source in strings:** `if: "paid? && shipped?"`, with `SyntaxValidator` and
  `validate_eval_string`. Node cannot evaluate Ruby (`docs/porting/runtime-facts.md`). The
  tests for it are `PERMANENT-SKIP`.
- **Runtime `private` and `protected`:** trails has none (`docs/porting/visibility.md`), so
  assertions that turn on it are dropped.
- **`state_machines-async`:** a separate gem, not requested. Using its `async:` option raises
  upstream's "not loaded" error.
- **The rest of `state_machines-diagram`** (Open question 3): the text renderer
  (`renderer.rb`), JSON and YAML documents (`document.rb`), and the Rust schema builder with
  the callback planner only it uses (`schema_builder.rb`, `callback_plan.rb`).
- **The rest of `diagram`:** its other seven diagram types.
- **`ruby-graphviz`:** GPL-2.0 (§ 9).

## Alternatives considered

- **Use XState or another JS library.** Rejected: none hooks into `save`, validations,
  transactions or scopes, and a Rails app's models could not move over.
- **Port AASM or Statesman instead.** They are separate gems with a different DSL. The
  request was for this family.
- **One package with subpaths**, as flipper has. Flipper is one repository with one version.
  These are separate repositories whose versions move independently.
- **Synchronous guards**, with an error when one answers a promise. Simpler to call, but a
  guard that queries the database is common in Rails apps and would have no port.

## Rollout

1. **Setup:** `state-machines-vendor-sources`, `state-machines-package-setup`
2. **Core:** `state-machines-eval-helpers`, `state-machines-branch-and-callback`,
   `state-machines-states`, `state-machines-events-and-paths`,
   `state-machines-transitions`, `state-machines-machine`,
   `state-machines-generated-helpers`, `state-machines-method-types`,
   `state-machines-test-helper`, `state-machines-overlapping-events`
3. **Core specs,** which can run side by side: `state-machines-branch-specs`,
   `state-machines-node-collection-specs`, `state-machines-functional-specs-vehicle`,
   `state-machines-functional-specs-refusals`, `state-machines-functional-specs-models`,
   `state-machines-event-specs-1`, `state-machines-event-specs-2`,
   `state-machines-event-collection-and-path-specs`, `state-machines-machine-specs-1`,
   `state-machines-machine-specs-2`, `state-machines-machine-specs-3`,
   `state-machines-machine-specs-4`,
   `state-machines-machine-collection-and-integration-specs`,
   `state-machines-state-specs-1`, `state-machines-state-specs-2`,
   `state-machines-transition-specs-1`, `state-machines-transition-specs-2`,
   `state-machines-transition-specs-3`, `state-machines-transition-collection-specs-1`,
   `state-machines-transition-collection-specs-2`,
   `state-machines-transition-collection-specs-3`
4. **ActiveModel:** `state-machines-model-constructors`,
   `state-machines-activemodel-integration`, `state-machines-activemodel-specs`
5. **Active Record:** `state-machines-activerecord-base`,
   `state-machines-activerecord-state-column-specs`,
   `state-machines-activerecord-integer-columns`, `state-machines-activerecord-enums`,
   `state-machines-activerecord-event-attribute-specs`,
   `state-machines-activerecord-callback-and-validation-specs`,
   `state-machines-activerecord-scope-and-i18n-specs`,
   `state-machines-activerecord-after-commit`,
   `state-machines-activerecord-direct-assignment`,
   `state-machines-activerecord-direct-assignment-specs`,
   `state-machines-model-type-generator`
6. **Audit trail:** `state-machines-restore-transaction-state-dispatch`,
   `state-machines-audit-trail-core`, `state-machines-audit-trail-test-models`,
   `state-machines-audit-trail-specs`, `state-machines-audit-trail-generator`
7. **Matchers and drawing:** `state-machines-vitest-matchers`,
   `state-machines-vitest-matchers-specs`, `state-machines-diagram-builder`,
   `state-machines-diagram-builder-specs`, `state-machines-graphviz`
8. **Close:** `state-machines-ruby-written-fixture`, `state-machines-parity-closeout`

The first useful result named in the Summary is `state-machines-activerecord-base` and
everything it depends on.

Phase 3 can run alongside phases 4 to 7.

## Verification

- `pnpm parity:api` and `pnpm parity:test` at 100% for each new package, less the permanent
  rows named in § Non-goals. No baseline rows.
- The Active Record and audit trail suites pass on SQLite, PostgreSQL and MariaDB.
- `Promise.all([vehicle.ignite(), vehicle.park()])` runs one event and refuses the other with
  `:contended`. The test fails if `Fiber.fork` is removed.
- A guard that answers a promise of `false` refuses the transition.
- A database written by the Ruby gems, with integer states and a transition table, reads the
  same in trails. `state-machines-ruby-written-fixture` makes it and tests it.

Sizes are upstream's non-blank, non-comment lines, taken as one line of TypeScript for one
of Ruby. No trial port backs them.

## Open questions

These are for the operator, and must be answered before the RFC goes `active`.

1. **Should guards be async (§ 3)?** It makes `canIgnite()` and `stateEvents()` async for
   everyone, including models whose guards never query. Recommendation: yes. The other way, a
   guard that forgets to load its data approves the transition.
2. **May the constructors of `ActiveModel::Model` and `ActiveRecord::Base` carry this gem's
   code (§ 5)?** Devise set the precedent. Recommendation: yes. The alternative is a general
   hook that any gem could use, which Rails does not have.
3. **Is part of `state_machines-diagram` enough (§ 9)?** Recommendation: yes. The rest
   writes a machine as plain text, JSON, YAML or a schema for a Rust library. It was not asked
   for, and adds 323 lines and 70 tests. It can follow as its own story.
4. **Is `dot` acceptable as a requirement (§ 9)?** Recommendation: yes, as in Ruby.
   `@viz-js/viz` (MIT) runs Graphviz as WebAssembly with nothing to install, but it cannot
   write PNG, which is upstream's default format.
5. **Do the matchers belong in `vitest-matchers` (§ 8)?** Recommendation: yes, following
   `i18n-spec`. A separate package would be easier to find under the gem's name.

## Changelog

- 2026-12-24: initial RFC
