---
rfc: "0461-aasm-gem-port"
title: "@blazetrails/aasm: port the aasm gem (states, events, guards, callbacks, Active Record)"
status: closed
created: 2026-12-27
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - aasm
  - activerecord-cli
clusters:
  - aasm-setup
  - aasm-core
  - aasm-core-specs
  - aasm-activerecord
  - aasm-tools
  - aasm-close
related-rfcs:
  - "0348-ruby-compat"
  - "0432-state-machines-gem-port"
---

# RFC 0461 — `@blazetrails/aasm`: port the aasm gem

## Summary

Port [aasm](https://github.com/aasm/aasm) 6.0.0 to a new package, `@blazetrails/aasm`. A class
declares its states and events in one block and gets a method for each event
(`await job.runBang()`), guards, callbacks, scopes, and a transaction around each saved change.
It works on plain classes and Active Record models.

The port is 23 stories, about 10,500 estimated lines, most of them tests. The first useful
result, an Active Record model whose events save and run callbacks, takes 7 of them, about
3,400 lines.

## Motivation

aasm has 113 million downloads on RubyGems. trails already has the other widely used gem,
`state_machines` (RFC 0432), but the two have different DSLs, method names and callbacks.
A Rails app built on aasm would have to rewrite its models to use it. No RFC covers aasm, and
trails has no package or vendor entry for it.

Measured at tag `v6.0.0` (commit `88061ec510`, 2026-07-05, MIT). Lib lines leave out comments
and blanks.

| Part                                         | Lib lines |        Tests | In this RFC |
| -------------------------------------------- | --------: | -----------: | ----------- |
| Core, Active Record, matchers, generator     |     1,805 |    548 RSpec | yes         |
| Minitest assertions                          |        57 |   8 Minitest | yes         |
| Other databases, RubyMotion, `minitest_spec` |       364 | not run here | no          |

All 556 tests pass on ruby 3.3.11 with Rails 8.1.4.1 and SQLite. The other databases' specs run
only when their gems are installed.

## Design

trails citations are at `e13b0f1b28` (trails `main` on 2026-12-27).

### 1. One package

aasm is one gem, so it is one package. It depends only on `ruby-compat`, which already has the
gem's one dependency, `Concurrent::Map` (`packages/ruby-compat/lib/concurrent/map.ts`).

The Active Record code is in the same package and is picked when the class descends from
`ActiveRecord::Base`, as upstream does. It reaches Active Record through the model and
`TopLevel`, so it needs no import. `activerecord`, `i18n`, `trailties` and `vitest` are optional
peer dependencies.

### 2. What a model looks like

```ts
class Job extends ApplicationRecord {
  static {
    include(this, AASM);
    this.aasm({ timestamps: true }, (aasm) => {
      aasm.state("sleeping", { initial: true });
      aasm.state("running", { beforeEnter: "warmUp" });
      aasm.state("cleaning");

      aasm.event("run", { afterCommit: "notifySomebody" }, (event) => {
        event.before((job) => job.log("Preparing to run"));
        event.transitions({ from: "sleeping", to: "running", guard: "hasCapacity" });
      });
    });
  }
}

await job.run(); // changes the state in memory
await job.runBang(); // and saves it
await job.mayRun();
await job.runWithoutValidationBang();
job.isRunning();
job.aasm().currentState; // "running"
Job.running(); // a scope
Job.STATE_RUNNING; // "running"
```

- **State and event names keep their Ruby spelling**, because they are data. `stage_one` is
  stored as `stage_one`, so existing rows still match. Generated methods and option keys are
  camelCase (`isStageOne`, `whinyTransitions`).
- **Blocks and functions get their object as the first argument**, where Ruby uses
  `instance_eval` and `instance_exec`. A callback is `(job, ...args) => {}`, so an arrow
  function works.
- **A string names a method.** In aasm a Symbol and a String both do, so nothing is lost.

### 3. What is async

A saved event runs `save`, and a guard often asks the database, so firing an event is async:
`run()`, `runBang()`, `fire()` and `fireBang()`. So is everything that runs a guard: `mayRun()`,
`permittedTransitions()`, and `states()` or `events()` with `permitted`. An unawaited promise is
truthy, so a guard that was not awaited would approve every transition. Guards and callbacks are
awaited one at a time, in order. RFC 0432 follows the same rule.

These stay synchronous: `isRunning()`, `currentState`, `humanState`, the scopes, and `states()`
and `events()` without `permitted`.

**The initial state's callbacks must be synchronous.** aasm runs that state's `beforeEnter` and
`afterEnter` when a record is built, or when a plain object's state is first read. Neither can
await. If one of them answers a promise there, the port raises `ArgumentError`. The same callback
is awaited when an event enters that state later (Open question 1).

### 4. Generated methods

aasm writes its methods onto the class. If a method of that name exists, aasm replaces it and
logs a warning. In Ruby a method defined **below** the `aasm` block wins, silently.

In JS every method in the class body exists before the static block runs, wherever it is
written. So a class's own `run()` always counts as "above": aasm replaces it and logs the
warning. An app that wants its own version assigns it after the `aasm` call or defines it in a
subclass (Open question 2).

### 5. Records that fire at the same time

aasm keeps two things on the **class** while one record's event is running. In Ruby only another
thread can see them. In trails any `await` in a guard or callback lets another record run.

- **Skipping validation.** `run_without_validation!` turns validation off for the class, fires,
  and turns it back on. Tested on the gem with a Fiber: while one record was paused inside it, a
  second, invalid record's `run!` saved without an error. Alone, it raises `RecordInvalid`.
- **Failed guards.** Each transition holds one list of failures, cleared at the start of each
  firing. A second record clears the first one's, so its `InvalidTransition` names the wrong
  guards or none.

A literal port would save invalid rows under ordinary load. Both values therefore move to
ruby-compat's `Fiber.fork` (`packages/ruby-compat/lib/fiber.ts:120`), which only the code inside
that call can see. `packages/state-machines/lib/transition-collection.ts:80` is the precedent.
Active Record support depends on this story, so it cannot ship without the fix.

**Two events on one record at once are not refused.** After
`Promise.all([job.run(), job.run()])` both may succeed, as with two threads in Ruby. aasm's
answer is `requiresLock`, which reloads the row under a lock: with it, the second of two copies
of a row is refused (tested). The port keeps that and documents it (Open question 3).

### 6. Types

Method names come from the machine, so TypeScript cannot see them. As in `state-machines`, the
package exports a mapped type:

```ts
interface Job extends AASMMethods<{ state: "sleeping" | "running"; event: "run" }> {}
```

For Active Record models, `trails-tsc` writes that line itself. That is a separate story, and
nothing else depends on it.

### 7. Active Record

- **Saving.** `runBang()` runs in `transaction({ requiresNew: true })`. A failed save puts the
  old state back and raises `RecordInvalid`, unless `whinyPersistence` is false.
- **Enum columns.** An integer column is treated as an enum, as upstream does, and the port
  reads the mapping from the model's `enum`.
- **`afterCommit`.** Upstream uses the `after_commit_everywhere` gem if it is installed. If not,
  it warns and runs the callback at once, even inside an outer transaction. trails has the same
  feature built in, from Rails 7.2: `currentTransaction().afterCommit`. The port always uses it,
  so an app gets the safe behaviour with nothing to install. The warning is not ported.
- The package joins the SQL lanes. Upstream tests SQLite only, so a failure on PostgreSQL or
  MariaDB is a finding to file, not a reason to change the port.

### 8. Test helpers and generator

The gem's four RSpec matchers become Vitest matchers with the same names and messages, in
`@blazetrails/aasm/rspec`. They stay in this package because they are in this gem; the matchers
in `vitest-matchers` come from gems of their own. The Minitest assertions become functions in
`@blazetrails/aasm/minitest`.

`trails generate aasm Job` writes the migration and adds an empty `aasm` block to the model.

## Non-goals

- **Sequel, Mongoid, Dynamoid and NoBrainer**, with their specs and generators: they are Ruby
  ORMs with no trails port.
- **Redis:** it needs the `redis-objects` gem, which trails has not ported. trails' `redis`
  package is a client, not that. It can follow as its own story.
- **CoreDataQuery and `motion-aasm`:** RubyMotion only.
- **`minitest_spec`:** it adds `must_*` methods to every object. The assertions behind it are
  ported.
- **The file and line of a failed function guard:** JS does not record where a function was
  written. The error holds the function instead, which is upstream's own fallback.

The files above are `PERMANENT` `unportedFiles` rows.

## Alternatives considered

- **Tell aasm users to move to `@blazetrails/state-machines`.** Rejected: every model, callback
  and call site would change.
- **Build aasm's DSL on top of `state-machines`.** Rejected for the same reason. Its own specs
  test the invoker, event and transition classes directly, so they would have nothing to run on.
- **Separate packages for the core and Active Record**, as `state-machines` has. Those are
  separate gems. This is one, and its Active Record part is 260 lines with no dependency.
- **Copy the skip-validation switch as it is** and document the risk. Rejected: it saves invalid
  data with no error.

## Rollout

1. **Setup:** `aasm-vendor-source`, `aasm-package-setup`
2. **Core:** `aasm-invokers`, `aasm-machine`, `aasm-dsl-and-instance`,
   `aasm-overlapping-records`, `aasm-method-types`
3. **Core specs:** `aasm-state-and-transition-specs`, `aasm-event-specs`,
   `aasm-callback-specs`, `aasm-callback-multiple-specs`, `aasm-guard-and-complex-specs`,
   `aasm-inspection-specs`, `aasm-namespace-and-subclass-specs`
4. **Active Record:** `aasm-activerecord-persistence`,
   `aasm-activerecord-scope-and-save-specs`, `aasm-activerecord-transaction-specs`,
   `aasm-activerecord-multiple-specs`, `aasm-localizer-specs`, `aasm-model-type-generator`
5. **Tools:** `aasm-test-helpers`, `aasm-generator`
6. **Close:** `aasm-parity-closeout`

The first useful result named in the Summary is `aasm-activerecord-persistence` and everything it
depends on. Phase 3 can run alongside phases 4 and 5, except that
`aasm-activerecord-multiple-specs` waits for `aasm-guard-and-complex-specs`.

## Verification

- `pnpm parity:api` and `pnpm parity:test` at 100% for `aasm`, less the permanent rows in
  § Non-goals. No baseline rows.
- The Active Record specs pass on SQLite, PostgreSQL and MariaDB.
- While one record is inside `runWithoutValidationBang()`, an invalid record's `runBang()`
  raises `RecordInvalid`. The test fails if `Fiber.fork` is removed.
- A guard that answers a promise of `false` refuses the transition.

Sizes are upstream's non-blank, non-comment lines, taken as one line of TypeScript for one of
Ruby. No trial port backs them.

## Open questions

These are for the operator, and must be answered before the RFC goes `active`.

1. **Should an async callback on the initial state raise (§ 3)?** Recommendation: yes.
   `state-machines` does this for its initial state. Skipping the callback, or running it without
   waiting, would hide the problem.
2. **Should aasm replace a class's own method of the same name (§ 4)?** Recommendation: yes, with
   upstream's warning. The alternative keeps the class's method, which suits Ruby code that
   defines its override below the block. But then calling the event would run that method and never change the state.
3. **Should two events on one record at once be refused (§ 5)?** Recommendation: no, as in the
   gem. `state-machines` refuses the second because its gem does.

## Changelog

- 2026-12-27: initial RFC
