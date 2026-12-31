---
title: "Rake tasks are items of the other level"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: [app-parity-names-what-it-does-not-read, readiness-reads-configured-paths-and-engines]
deps-rfc: []
est-loc: 110
priority: null
pr: trails#12114
claim: "2026-12-31T12:59:46Z"
assignee: "app-parity-reads-rake-tasks"
blocked-by: null
closed-reason: null
---

## Context

trails runs an app's rake tasks from `lib/tasks/**/*.rake.{ts,js}`
(`packages/trailties/lib/engine/configuration.ts:58`), and `@blazetrails/rake` ports rake.
App parity globs `*.rb` only, so a `.rake` file is never read, and `levels.other.paths`
cannot add it.

## Acceptance criteria

- [ ] `.rake` files under `lib/tasks` and an engine's `lib/tasks` are read. Each `task` is
      an item, named with its namespaces: `books:import`.
- [ ] Methods that a `.rake` file defines are items as in any other file.
- [ ] The port's side is read from the `.rake.ts` file of the same name.
- [ ] A task whose name is not a literal is an unread item.
- [ ] Readiness reads the calls of these files.
      `readiness-reads-configured-paths-and-engines` makes it read what a level claims, so
      this needs a test and no second glob.
