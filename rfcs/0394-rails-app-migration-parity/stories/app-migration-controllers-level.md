---
title: "Controllers level: actions, before_action filters and strong params"
status: in-progress
updated: 2026-12-26
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11882
claim: "2026-12-26T10:44:34Z"
assignee: "app-migration-controllers-level"
blocked-by: null
closed-reason: null
---

## Context

Controllers are counted today only as plain `def`s by
`extract-ruby-app.rb:32` (`visit_def_node`); filters and strong params are
invisible. The trails side lives under `examples/electron-writebook/app/controllers`.

## Acceptance criteria

- [ ] Each controller reports its public actions, `before_action` /
      `after_action` / `around_action` / `skip_*` filters with `only:` /
      `except:` / `if:` keys, and `params.require(...).permit(...)` keys.
- [ ] Each is an item matched against the trails controller at the
      `rubyFileToTs` path (`packages/parity/lib/conventions.ts:326`).
- [ ] A permitted key missing on the trails side is an item, so a strong-params
      gap is visible.
- [ ] Verified on writebook's controllers.
- [ ] Config: `levels.controllers.filters` adds app-specific filter macros to
      count alongside `before_action` and friends.
