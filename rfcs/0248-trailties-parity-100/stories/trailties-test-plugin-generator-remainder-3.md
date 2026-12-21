---
title: "trailties-test-plugin-generator-remainder-3"
status: done
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps:
  - plugin-prerelease-generate-runs-npm-despite-skip-install
  - generated-plugin-bin-trails-cannot-boot
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11583
claim: "2026-12-21T20:50:54Z"
assignee: "app-template-dummy-app-load-defaults-float-version"
blocked-by: null
closed-reason: null
---

## Context

Remainder of `trailties-test-plugin-generator-remainder-2`. That PR made the plugin's
`templates/package.json.tt` emit `packageEntries()` (Rails' `plugin/templates/Gemfile.tt`), added the
`trailsPackageEntry` override (`plugin_generator.rb:338-349`), and ported `:242` "custom database dependency".
These are still Miss for `vendor/rails/v8.0.5.2/railties/test/generators/plugin_generator_test.rb`
(ported in `packages/trailties/test/generators/plugin-generator.test.ts`):

- `:236` default database dependency is sqlite. `assert_gem "sqlite3"` has no answer: `databasePackageEntry`
  (`lib/generators/app-base.ts:536`) returns nothing for sqlite unless the driver is better-sqlite3, and
  `@blazetrails/sqlite3` rides `TRAILS_PACKAGES` (`app-base.ts:1020`), not `database_gemfile_entry`.
  Converge the sqlite3 entry onto `databasePackageEntry`.
- git default branch `:138`, `:150`; `:167` full mode with almost all skip options; `:217`, `:222` `-m` template;
  `:260`, `:268`, `:275`; `:712`, `:731`; `:616`; subprocess `bin/trails g` `:301`, `:578`, `:743`, `:836`, `:853`,
  `:862`, `:875`, `:890`, `:903`.

## Acceptance criteria

- [ ] Every test above matched in `pnpm parity:test -- --package trailties`, or parked `PERMANENT-SKIP:` citing a CLAUDE.md section.
- [ ] The sqlite3 package entry comes from `databasePackageEntry`.
