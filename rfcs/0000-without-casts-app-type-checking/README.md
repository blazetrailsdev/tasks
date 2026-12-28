---
rfc: "0000-without-casts-app-type-checking"
title: "Type-checking an app needs no casts"
status: draft
created: 2026-12-27
updated: 2026-12-27
owner: "@deanmarano"
packages:
  - actionmailer
  - actionpack
  - actionview
  - activemodel
  - activerecord
  - activerecord-cli
  - activesupport
  - devise-passwordless
  - trails-tsc
  - trailties
  - website
clusters:
  - views-and-trails-tsc
  - active-record-types
  - declarations-an-app-meets
  - examples-and-openapi
related-rfcs:
  - "0356-trails-tsc"
  - "0296-activerecord"
  - "0035-tsserver-editor-plugin"
  - "0136-trailmap"
  - "0262-campfire-port"
  - "0385-twitter-clone-full"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number when this lands on main. -->

# RFC — Type-checking an app needs no casts

## Summary

An app written the way Rails apps are written should pass `trails build` with no casts and no `--no-check`. Today it does not: types reject valid Rails calls, accept invalid ones, or give up on a view's names. This RFC takes 38 open stories where trails' types or its type checker, `trails-tsc`, are what is wrong.

## Motivation

Every story below was read, and every claim was compared with trails `main` at `1ed6a286ce` (2026-12-27). Three words say how far each fault was confirmed:

- **Ran:** the fault was reproduced by running that commit.
- **Read:** the code at that commit still has the shape the story describes. It was not run.
- **Reported:** only the story says so. Neither the cause nor the symptom was confirmed.

**Example apps work around the types (ran).** The apps under `examples/` contain 306 casts (`as any`, `as never` or `as unknown as`) in their `app`, `config`, `lib` and `test` directories. Two apps hold 297 of them: `chat` (the Campfire port, RFC 0262) with 239, and `electron-writebook` with 58.

Tests hold 196 of the 306, many of them for mocks. The other 110 are in app code. Counted by hand, 21 of those exist for one reason: the code calls a model's scope or class method on a relation, such as `Current.user.rooms.directs()`. That is `relation-type-hides-model-class-methods`, the most valuable single story here. Its acceptance criteria cover only methods that return a relation. Some of the 21 return a record, such as `User.active().findByTransferId(…)`, so the story is widened below.

**Two example apps switch the check off (ran).** `chatter` and `twitter-clone` build with `--no-check`. The second one waits for Devise's generated views, which RFC 0385 tracks.

**Types that are wrong for valid code (read).**

- `findOrCreateByBang` and `createOrFindByBang` are typed as possibly `undefined`. They raise instead.
- `errors.fullMessages` is typed as possibly holding `null`.
- `Migration.get(…)` returns a type with no adapter, so `t.jsonb` does not compile.
- `Trails.logger` rejects a `BroadcastLogger`, which Rails apps put there.

**Types that are silent about invalid code.** The keys of `order` and `where` are not compared with the model's columns (reported). A name that a view does not define falls through to JavaScript's globals, so a template local named `global` gets the type of `globalThis` (read).

The stories with an estimate add up to 1,800 LOC. 13 of the 38 have no estimate, so that total is a floor, not a forecast.

### Where the stories come from

The stories sit in these package RFCs until they are moved: 0356-trails-tsc (15), 0296-activerecord (11), 0357-trailties (4), 0291-actionpack (3), 0297-activerecord-cli (2), 0290-actionmailer (2), 0295-activemodel (1).

## Design

### Rules for every story

- Fix the declaration, not the caller. If a story names a cast, it is done when that cast is deleted.
- For a story about a type, add a type test for both sides: the valid call compiles, and a wrong one does not. A story about the build or the OpenAPI output needs an ordinary test.
- Do not widen a type to `any` or `unknown` to remove a cast. That moves the fault to the next line.
- A type test must also run against the published `.d.ts` files, since an app never sees the source.

### Partly done already

- `configuration-hosts-type-admits-nil-and-ipaddr`: an `IPAddr` inside a list is accepted now. `null` and a single value are not.
- `trails-tsc-view-globals-typed-never`: most of the names it lists have types now. `chatter` still builds with `--no-check`.
- `tse-stand-in-render-uses-actionview-render-options`: collection arguments were added, but the declaration is still a second copy.

### The largest shared cause

A method that is declared as a property on `Base`, `ActionController::Base` or a mailer cannot be overridden with a method in a subclass (TS2425). `base-declared-members-overridable-as-methods`, `controller-default-url-options-overridable-as-a-method` and `controller-payload-hooks-overridable-as-methods` are three cases of it. Choose one shape and use it for all three.

### Edits to the story files

- `relation-type-hides-model-class-methods`: its criteria cover only static methods that return a relation. Widen them to every static method, as Rails does, with a type test for one that returns a record.

### Work in other RFCs

- `story-pages-and-dashboard-render-through-instance-assigns` (RFC 0136, blocked) depends on `trails-tsc-views-strict-mode-types-helpers-and-locals-fed-views`. This RFC is the last to activate, so do that story early. It depends on nothing. See question 3.
- `lsp-diagnostic-remap` (RFC 0035, draft) maps positions in the editor. `tse-view-diagnostics-map-to-tse-source` maps them on the command line. Both use `packages/trails-tsc/lib/remap.ts`, so the command-line story goes first and the editor reuses it.
- `model-type-plugin-registers-gem-class-macros` (RFC 0385, draft) changes the same model walker as `trails-tsc-resolves-spread-skip-time-zone-conversion-lists`.
- RFC 0136 is where most `trails-tsc` faults were found. trailmap can delete its own workarounds when it takes a trails release with these fixes. That is not part of this RFC.

### `views-and-trails-tsc` (10)

`trails-tsc` types the names a view reads, and reports faults where the author can see them.

- `trails-tsc-view-globals-typed-never`: names a view can reach are not typed `never`. Read; partly done.
- `trails-tsc-views-strict-mode-types-helpers-and-locals-fed-views`: strict mode types helpers and passed locals. Reported.
- `trails-tsc-template-local-not-shadowed-by-a-global`: a local named `global` is not `globalThis`. Read.
- `view-assign-named-like-a-helper-types-circular`: a view variable named `tag` type-checks. Reported.
- `tse-types-block-can-name-a-model`: a `types:` block can name a model. Reported.
- `tse-stand-in-render-uses-actionview-render-options`: `render` in a view uses Action View's own options type. Read; partly done.
- `tse-view-diagnostics-map-to-tse-source`: errors name the `.tse` line. Reported.
- `editor-plugin-reports-a-promise-as-a-view-condition`: the editor shows a promise used as a condition. Read.
- `trails-tsc-and-views-build-require-a-database`: a build does not need a database. Reported.
- `trails-tsc-views-build-fails-location-not-defined-on-playground`: the views build works on the playground app. Reported.

### `active-record-types` (13)

Queries, migrations and errors are typed as what they return.

- `find-or-create-by-bang-typed-as-never-undefined`: the bang finders never return `undefined`. Read.
- `float-attribute-is-boxed-number-but-typed-number`: a float's type and its value agree. Reported.
- `merge-with-unscoped-preload-keeps-preloaded-record-type`: `merge` forgets a preload that was removed. Reported.
- `migration-get-cannot-name-its-adapter`: a PostgreSQL migration can call `t.jsonb`. Read.
- `remove-index-accepts-every-add-index-option`: `removeIndex` takes every `addIndex` option. Read.
- `preloaded-inference-types-nested-preload-specs`: nested preloads are typed. Reported.
- `relation-scopes-augmentations-by-package-name-and-by-file-do-not-merge`: scopes declared in two ways merge. Reported.
- `relation-type-hides-model-class-methods`: a relation's type has the model's class methods. Read.
- `order-where-hash-keys-unchecked-against-columns`: `order` and `where` keys are checked against columns. Reported.
- `abstract-class-receiver-for-remaining-base-statics`: class methods can be called on an abstract class. Read.
- `trails-tsc-sees-concern-included-associations`: associations declared by a concern are typed. Reported.
- `trails-tsc-model-registry-by-class-identity`: two models with one name are told apart. Read.
- `trails-tsc-resolves-spread-skip-time-zone-conversion-lists`: a list built with a spread is read. Read.

### `declarations-an-app-meets` (11)

Framework classes accept the calls and overrides Rails documents.

- `actionmailer-action-class-methods-are-typed`: `PostMailer.published(post)` is typed. Read. A story in "A new app works as generated" waits for this one.
- `add-delivery-method-is-callable-on-a-subclass`: `ApplicationMailer.addDeliveryMethod` needs no cast. Read.
- `base-declared-members-overridable-as-methods`: a model can override `toParam` and its siblings. Read.
- `controller-default-url-options-overridable-as-a-method`: a controller can override `defaultUrlOptions`. Read.
- `controller-payload-hooks-overridable-as-methods`: a controller can override `appendInfoToPayload`. Read.
- `parameters-to-hash-returns-an-indexable-record`: `params.toHash()` can be indexed. Read.
- `errors-full-messages-typed-nullable`: `fullMessages` is a list of strings. Read.
- `configuration-hosts-type-admits-nil-and-ipaddr`: `config.hosts` takes what Rails takes. Read; partly done.
- `trails-logger-slot-rejects-broadcast-logger`: `Trails.logger` takes a `BroadcastLogger`. Read.
- `engine-controllers-drop-host-route-helper-types`: an isolated engine's controller does not see the host's routes. Reported.
- `non-exported-test-class-gets-included-engine-url-helpers`: a test class that is not exported gets route types. Reported.

### `examples-and-openapi` (4)

The example apps type-check, and the generated API description matches the app.

- `chatter-example-typechecks-clean`: `chatter` builds without `--no-check`. Read.
- `electron-writebook-typecheck-clean`: `electron-writebook` type-checks clean. Reported.
- `openapi-oneof-repeats-identical-branches`: `oneOf` lists each shape once. Read.
- `openapi-query-param-not-body`: a query parameter is not documented as a body field. Read.

## Non-goals

- **Run-time behavior:** a call that returns the wrong value is in "Active Record: silent wrong answers and second databases".
- **A new editor plugin:** RFC 0035 is a draft for that. One story here adds a check to the plugin that exists.
- **Devise's generated views in twitter-clone:** RFC 0385. Its `--no-check` is not counted in this RFC's target.
- **Type speed:** no story here is about how long a check takes. A change that slows `pnpm examples:typecheck` by more than 10% needs a reason in its PR.
- **Zero casts in every example:** some casts model Ruby code that no type can describe.

## Alternatives considered

- **Generate all types from the Rails source:** Ruby has no types to generate from, and the wrong declarations here are wrong about TypeScript, not Ruby.
- **Add a lint rule that bans casts in apps:** it would block app authors on faults only trails can fix.
- **Split `trails-tsc` from the framework declarations:** possible, but the example apps meet both at once, and the count below only moves when both are fixed.

## Rollout

1. **Merge.** The finalizer assigns this RFC its number.
2. **Ingest.** `tasks ingest` publishes the RFC to the shared database.
3. **Move the stories**, one command per cluster. `<rfc>` is the numbered directory name. `tasks rehome` does not set a story's `cluster:`, so step 5 sets it to the cluster named here.

   ```bash
   # views-and-trails-tsc
   tasks rehome \
     trails-tsc-view-globals-typed-never \
     trails-tsc-views-strict-mode-types-helpers-and-locals-fed-views \
     trails-tsc-template-local-not-shadowed-by-a-global \
     view-assign-named-like-a-helper-types-circular \
     tse-types-block-can-name-a-model \
     tse-stand-in-render-uses-actionview-render-options \
     tse-view-diagnostics-map-to-tse-source \
     editor-plugin-reports-a-promise-as-a-view-condition \
     trails-tsc-and-views-build-require-a-database \
     trails-tsc-views-build-fails-location-not-defined-on-playground \
     --to <rfc>
   ```

   ```bash
   # active-record-types
   tasks rehome \
     find-or-create-by-bang-typed-as-never-undefined \
     float-attribute-is-boxed-number-but-typed-number \
     merge-with-unscoped-preload-keeps-preloaded-record-type \
     migration-get-cannot-name-its-adapter \
     remove-index-accepts-every-add-index-option \
     preloaded-inference-types-nested-preload-specs \
     relation-scopes-augmentations-by-package-name-and-by-file-do-not-merge \
     relation-type-hides-model-class-methods \
     order-where-hash-keys-unchecked-against-columns \
     abstract-class-receiver-for-remaining-base-statics \
     trails-tsc-sees-concern-included-associations \
     trails-tsc-model-registry-by-class-identity \
     trails-tsc-resolves-spread-skip-time-zone-conversion-lists \
     --to <rfc>
   ```

   ```bash
   # declarations-an-app-meets
   tasks rehome \
     actionmailer-action-class-methods-are-typed \
     add-delivery-method-is-callable-on-a-subclass \
     base-declared-members-overridable-as-methods \
     controller-default-url-options-overridable-as-a-method \
     controller-payload-hooks-overridable-as-methods \
     parameters-to-hash-returns-an-indexable-record \
     errors-full-messages-typed-nullable \
     configuration-hosts-type-admits-nil-and-ipaddr \
     trails-logger-slot-rejects-broadcast-logger \
     engine-controllers-drop-host-route-helper-types \
     non-exported-test-class-gets-included-engine-url-helpers \
     --to <rfc>
   ```

   ```bash
   # examples-and-openapi
   tasks rehome \
     chatter-example-typechecks-clean \
     electron-writebook-typecheck-clean \
     openapi-oneof-repeats-identical-branches \
     openapi-query-param-not-body \
     --to <rfc>
   ```

4. **Settle the open questions.** The operator answers each one, or defers it to the story it blocks. That story then stays in draft and carries the question.
5. **Edit the story files**, in the same PR that sets `cluster:`. Workers read the story, not this README. Make every change under "Edits to the story files", and cut the finished work listed under "Partly done already" from those stories.
6. **Set the dependencies.** The ready queue follows `deps`, not this text.

   ```bash
   tasks set-deps lsp-diagnostic-remap --add tse-view-diagnostics-map-to-tse-source
   ```

7. **Activate**: `tasks rfc-status <rfc> active`.
8. **Check each story, then mark it ready** with `tasks status-set <id> ready`, one cluster at a time:
   - Reproduce a **Reported** fault first. If it is gone, close the story as `FALSIFIED:` with the evidence. In the sweep behind this RFC, 13 of 171 stories were already fixed.
   - Give a story with no estimate an `est-loc`, and split it if it is over the 700 LOC limit.
9. **Order of work.** Past the dependencies above, this is a preference. Do `actionmailer-action-class-methods-are-typed` first, because a story in "A new app works as generated" waits for it. Then settle the shape for overridable members, and do the rest in any order. The two example-app stories come last: they prove the others.

This is the last of the five RFCs to activate, after "Views and packaged engines".

## Verification

| Measure                                                                                                                                                                   | Now      | Target      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- |
| Example apps that build with `--no-check`, not counting twitter-clone (RFC 0385)                                                                                          | 1        | 0           |
| Casts in example app code (`git grep -ohE "as (any\|never\|unknown as)" -- ':(glob)examples/*/app/**' ':(glob)examples/*/config/**' ':(glob)examples/*/lib/**' \| wc -l`) | 110      | 89 or fewer |
| Of those, casts for a scope or class method on a relation                                                                                                                 | 21       | 0           |
| Stories about a type that closed with a test for the valid and the invalid call                                                                                           | none yet | all of them |
| Stories open                                                                                                                                                              | 38       | 0           |

`pnpm examples:typecheck` runs in CI already and must stay green throughout.

## Open questions

1. **Which shape makes a member overridable?** Options: declare a method signature on the class, or keep the property and give subclasses a type that accepts a method. Recommendation: the method signature, because it is what an app author expects to override. Try it on `toParam` first and measure the check time.
   Blocks: `base-declared-members-overridable-as-methods`, `controller-default-url-options-overridable-as-a-method` and `controller-payload-hooks-overridable-as-methods`.
2. **Should the mailer story move to "A new app works as generated"?** Recommendation: yes; the same question is open there.
   Blocks: nothing here. If it stays, do it first.
3. **Should `trails-tsc-views-strict-mode-types-helpers-and-locals-fed-views` go into an earlier RFC?** One trailmap story waits for it. Recommendation: no. That story tidies two pages that work today, so doing this one early in this RFC is enough.
   Blocks: nothing here.

## Changelog

- 2026-12-27: initial RFC
