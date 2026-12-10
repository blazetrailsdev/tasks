---
title: "A non-eager boot loads constants on demand, if the operator rules for it"
status: closed
updated: 2026-12-10
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: eager-load
packages: ["trailties", "zeitwerk", "activerecord", "actionpack"]
deps: ["boot-eager-load-cost-measured"]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: "2026-12-10T00:10:04Z"
assignee: "boot-eager-load-cost-measured"
blocked-by: null
closed-reason: "FALSIFIED: RFC 0286 open question 2 ruled (a) by the operator on 2026-12-09; the forced boot eager load stays, so there is no non-eager boot to load on demand"
---

## Context

Not to be started unless RFC open question 2 is ruled (b) or (c). Under (a)
this story closes `FALSIFIED:`, and RFC 0142 story
`non-eager-boot-defers-autoload-to-first-reference` re-parks the four tests
`PERMANENT-SKIP:`.

That 0142 story is not a dependency. Its criteria are the operator decision
and "if the boot is converged, the four tests pass unmodified", and making
them pass is this story's work, so neither could finish first. Under (b) or
(c) the ruling meets its first criterion and this story takes over its
second; it is reported to the operator to be closed as superseded by this
one. This story does not change its status.

`packages/trailties/CLAUDE.md` § "The application loader is Zeitwerk" rules
that both setup initializers end in an awaited `eagerLoad`, "whatever
`config.eager_load` says", because lookup is synchronous and a load is not.
Rails loads on first reference
(`vendor/rails/v8.0.5.2/railties/lib/rails/application/finisher.rb:17-45`,
which ends at `autoloader.setup`). RFC 0142 story
`non-eager-boot-defers-autoload-to-first-reference` holds the operator
decision and the four parked tests in
`packages/trailties/test/application/loading.test.ts` and
`zeitwerk-integration.test.ts`.

A generated graph does not make a synchronous `constGet` able to load. It
offers two narrower things: the framework's own awaited lookups can load
through `autoloadGet` (`packages/zeitwerk/lib/core-ext/kernel.ts:85-108`), and
a string-named dependency that is readable statically (`hasMany("comments")`,
which `resolveAssociationTarget` already reads,
`packages/activerecord-cli/lib/type-virtualization/resolve-target.ts:6-10`)
can be recorded so that loading `Post` loads `Comment`.

## Acceptance criteria

- [ ] With `config.eagerLoad = false`, `setup_main_autoloader` and
      `setup_once_autoloader` end at `setup`, as Rails' do, and the
      `@inventedArm eagerLoad` receipt (`application/finisher.ts:92`) comes
      off. With `true`, behaviour is today's.
- [ ] The lookups on a request path that already await (controller dispatch,
      job deserialization, and each other site the story inventories with its
      Rails `file:line`) load a missing constant before reading it.
- [ ] Under option (c): the graph records string-named edges, and loading a
      model loads the models its associations name.
- [ ] A name the graph cannot know (a polymorphic type read from a row, a
      `constantize` of request data) that is not yet loaded raises
      `NameError`, and the message says the constant is autoloadable but not
      loaded. The trailties section records this as the remaining difference
      from Ruby.
- [ ] The four parked tests pass unmodified, or each one that cannot is
      reported with the reason.
- [ ] `packages/trailties/CLAUDE.md` is rewritten with the ruling's date.

## Definition of done

Making `constGet`, `constantize`, `compute_type` or `reflection.klass` async
does not close this story; RFC 0213's non-goal on lazy `import()` stands.
