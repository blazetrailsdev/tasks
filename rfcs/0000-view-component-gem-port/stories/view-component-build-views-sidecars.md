---
title: "Teach trails-tsc build-views to emit typed modules for component sidecar and inline templates"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-core
packages: ["trails-tsc"]
deps: [view-component-vendor-and-package]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Design §2 item 1; **blocked on the operator ruling in RFC Open question
1**. `packages/trails-tsc/lib/build-views.ts:49-51` walks only
`app/views`. Components live under `app/components` (Rails' default
`view_component_path`, `vendor/view_component/v4.25.0/lib/view_component/config.rb:106-230`), with
sidecars found by `Base.sidecar_files` (`vendor/view_component/v4.25.0/lib/view_component/base.rb:631-686`)
and inline templates declared by `erb_template`
(`vendor/view_component/v4.25.0/lib/view_component/inline_template.rb:10-35`).

The build step emits, per component template, the same typed stand-in it
emits for a view, with `this` typed as the component class, and writes a
component map (class → file, identifier, sidecar list, constructor option
names, `render(new X(...))` sites) that the compiler, the collection
parameter validation and `CacheDigest` read at run time. It also emits the
declaration-merged interface for slot methods (Design §4).

## Acceptance criteria

- `trails build` on an app with `app/components/user-card-component.ts` and
  `user-card-component.html.tse`
  emits a module the loader finds, with a source map back to the `.tse`.
- A template reading a nonexistent component member fails `tsc`.
- A `static tseTemplate` string literal is emitted as an inline template; a
  template literal with an interpolation is a build error naming the file.
- `watch-views` rebuilds a component template on change.
