---
title: "test-projects-import-packages-they-do-not-reference"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

`tsc --build` orders projects by their declared `references`, not by their imports. A project
that imports a workspace package it does not reference compiles in a cold build only if that
package happens to finish first. trails#11846 lost that race for
`packages/rack-test/tsconfig.test.json` (it imports `@blazetrails/activesupport` and referenced
only `./tsconfig.json`): `Build website preview` and the three playground smokes failed with
TS2307, while a warm local build passed. That edge is declared in trails#11846.

These projects still import a package that is not in their reference closure, and declaring the
edge makes no cycle:

- `sqlite3`, `web-push`, `addressable` `tsconfig.test.json`: `vitest-matchers`
- `dalli`, `mini-magick` `tsconfig.test.json`: `date`
- `warden/tsconfig.test.json`: `rack-session`
- `trailties/tsconfig.test.json`: `warden`, `vite-plugin-trails`, `rack-cors`
- `lexxy/tsconfig.test.json`: `turbo`, `rack-cors`
- `vite-plugin-trails/tsconfig.test.json`: `vite-trails`, `devise-i18n`
- `trails-tsc/tsconfig.json`: `actionpack`; `trails-tsc/tsconfig.test.json`: `jbuilder`
- `activerecord-cli/tsconfig.test.json`: `actionpack`, `actionmailer`, `trails-tsc`, `actiontext`

`trails-tsc/tsconfig.json` (`trailties`, `jbuilder`) and `activerecord-cli/tsconfig.json`
(`activestorage`, `actiontext`) import across what would be a reference cycle, so they need their
own answer. The list comes from a regex over import specifiers, so check each row for a string
that only looks like an import.

## Acceptance criteria

- [ ] Every listed project declares the packages it imports, or its row is shown not to be a real import.
- [ ] A guard test fails when a project in the root `tsconfig.json` imports a workspace package outside its reference closure.
- [ ] `tsc --build --clean` followed by `tsc --build` passes from cold.
