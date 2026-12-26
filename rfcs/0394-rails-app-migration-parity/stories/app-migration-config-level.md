---
title: "Config level: application config, environments and initializers"
status: in-progress
updated: 2026-12-26
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report, app-migration-rails-api-readiness]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11904
claim: "2026-12-26T21:58:27Z"
assignee: "app-migration-config-level"
blocked-by: null
closed-reason: null
---

## Context

`config/` is outside `extract-ruby-app.rb:85`'s glob. Writebook's port has
`examples/electron-writebook/config/{application,environment,database}.ts`,
`environments/` and `initializers/`.

## Acceptance criteria

- [ ] Each `config.<path> = <value>` in `config/application.rb` and
      `config/environments/*.rb` is an item (setting path + literal value),
      matched to the port's TS config with camelCased keys.
- [ ] Each `config/initializers/*.rb` is an item matched to its TS initializer
      by file name; its top-level config assignments are sub-items.
- [ ] A setting trails does not implement is reported as unported (cross-checked
      with the readiness story), distinct from one the port just has not set.
- [ ] Config: `levels.config.exclude` takes `{ setting, reason }` entries for Rails
      settings with no meaning in the port; they are exclusions, shown with
      their reason rather than as missing, and scored `strict`.
