---
title: "scaffold writes the tasks of a .rake file"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 110
priority: null
pr: trails#12129
claim: "2026-12-31T17:29:51Z"
assignee: "app-parity-reads-calls-on-block-parameters-and-self"
blocked-by: null
closed-reason: null
---

## Context

Since trails#12114 each `task`, `multitask` or `Rake::Task.define_task` of a `.rake` file is a scored item of the `other` level, matched in the `.rake.ts` file it ports to (`packages/app-parity/lib/tasks.ts`, `packages/app-parity/lib/app-compare.ts`). `scaffold` writes no file for them: `packages/app-parity/README.md:191` says "The tasks of a `.rake` file are not written. Port them yourself." So the report lists a missing item that `scaffold` cannot start.

trails runs these files from `lib/tasks/**/*.rake.{ts,js}` (`packages/trailties/lib/engine/configuration.ts:58`), and `@blazetrails/rake` ports the DSL.

## Acceptance criteria

- [ ] `scaffold` writes `lib/tasks/<name>.rake.ts` for a `.rake` file, with each task in its namespaces, its description, its arguments and its prerequisites, in the order of the Ruby file.
- [ ] The body of a task throws and names the Ruby `file:line`, as a scaffolded method body does.
- [ ] A task whose name is not a literal is not written, and is still reported as unresolved.
- [ ] The written file typechecks, and a comparison after `scaffold` finds each task it wrote.
- [ ] The README line that says tasks are not written is removed.
