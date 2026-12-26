---
title: "Views level: templates, partials, layouts and helpers"
status: in-progress
updated: 2026-12-26
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11882
claim: "2026-12-26T10:44:34Z"
assignee: "app-migration-controllers-level"
blocked-by: null
closed-reason: null
---

## Context

`extract-ruby-app.rb:85` reads only `.rb` files, so `app/views/**` never enters
the report; RFC 0263 leaves views out of scope. Writebook's port keeps views in
`examples/electron-writebook/app/views` as `.tse`.

## Acceptance criteria

- [ ] Every `app/views/**/*.{erb,builder,jbuilder,turbo_stream.erb}` template is an
      item, matched to its `.tse` (or `.ts`) counterpart by path, with `erb`
      read as `tse` per docs/ruby-ts-conventions.md.
- [ ] Partials and layouts are listed under their own sub-heading.
- [ ] `app/helpers/**` methods count in this level (moved out of the generic
      `api` bucket).
- [ ] A template format with no trails renderer (e.g. `.haml`, `.slim`) is
      reported as blocked, naming the gem.
- [ ] Config: `levels.views.extensions` maps a template extension to its port
      extension (default `erb` → `tse`).
