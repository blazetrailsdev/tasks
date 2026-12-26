---
title: "Level taxonomy and per-level report shape for app parity"
status: in-progress
updated: 2026-12-25
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-parity-package]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11868
claim: "2026-12-25T23:44:31Z"
assignee: "app-migration-level-taxonomy-and-report"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/app-compare/app-compare.ts:78-79` types every result as
`kind: "api" | "test"`, and `extract-ruby-app.rb:85` globs `{app,lib,test}/**/*.rb`
without regard to which layer of the app a file belongs to. The `APPS` registry
(`app-compare.ts:38-43`) is replaced by config in RFC 0263 `app-parity-package`;
this story adds the level dimension on top of that config.

## Acceptance criteria

- [ ] A path table maps Rails app paths to the levels `schema`, `models`,
      `controllers`, `routes`, `views`, `jobs`, `gems`, `config`, `tests`, with
      `other` for anything unmatched.
- [ ] `parity.config.ts` gains the `levels` block in the RFC's Design
      (§ Configuration), typed from a level registry each level story adds
      its keys to; an unknown level or key fails typechecking.
- [ ] Configuration keys (`paths`, and each level's own) and exclusion keys
      (`exclude`, `disabled`) are separate in the type. Every exclusion is an
      object with a non-empty `reason`; a bare string is a type error.
- [ ] The text report prints each level's exclusion count beside its
      percentage and the total in the summary; `--level` lists each excluded
      item with its reason. JSON carries `score` and `strict` (excluded items
      counted as missing) per level and in the rollup.
- [ ] Two levels claiming one file is a config error naming both globs; a
      `disabled` level prints `disabled (<reason>)` and counts as all-missing
      in `strict`.
- [ ] 0263's `surfaces` / `floors` keys are accepted as aliases, with a test.
- [ ] Every report item carries its level; the text report prints one line per
      level (`matched/total`, %) and an overall rollup, and `--level <name>`
      prints one level's file and item drilldown.
- [ ] The JSON document adds a `levels` key (per level: totals, percentage,
      files, items) to the 0263 `schemaVersion` document.
- [ ] Every item today's writebook `parity:app` run extracts lands in exactly
      one level: a test fails if any item is dropped or double counted.
- [ ] The rollup weighting is decided and recorded in the RFC (Open question 1).
