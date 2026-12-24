---
title: "Vitest: trails-tsc's tests move to the runtime project"
status: done
updated: 2026-12-24
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11782
claim: "2026-12-24T01:14:32Z"
assignee: "tasks-sync-recovers-from-a-leftover-autostash-rebase"
blocked-by: null
closed-reason: null
---

## Context

trails#11765 moved nine packages from Vitest's `other` project to `runtime`. trails-tsc is the one package of that story left in `other` (`vitest.config.ts:1117`), for two reasons found in a trial run:

- `packages/trails-tsc/test/examples-build-views.test.ts` boots `examples/twitter-clone`, whose `@blazetrails/*` imports resolve through its own `node_modules`. Without `other`'s `server.deps.inline: [/\/node_modules\/@blazetrails\//]` (`vitest.config.ts:1119`) it fails with `Devise.secret_key was not set`. With that option added to a trial `runtime` project it passed.
- `packages/trails-tsc/test/plugins/tse-stand-in.test.ts` needs actionview's test template compiler, which `other` loads as a setup file.

`server.deps.inline` is a project option, so a test cannot import it. The effect of adding it to `runtime` on the packages already there has not been measured.

## Acceptance criteria

- [ ] The trails-tsc tests that can run in `runtime` do, and `tse-stand-in.test.ts` imports the template compiler itself
- [ ] `examples-build-views.test.ts` runs in a project that inlines `@blazetrails/*`, either because `runtime` gains the option, with its startup cost measured before and after, or because that file alone stays in `other`
- [ ] `vitest list --filesOnly` gives the same distinct files before and after, and no test is skipped or changed except for imports
- [ ] The isolated coverage run (`TRAILS_TSC_COVERAGE=1`) still covers the package
