---
title: "Teach trails-tsc build-views to emit typed component sidecar modules and a component map"
status: draft
updated: 2026-12-08
rfc: "0000-view-component-gem-port"
cluster: vc-core
packages: ["trails-tsc"]
deps: ["view-component-vendor-and-package"]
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

RFC Design §2 item 1. **Blocked on the operator ruling in RFC Open
question 1.** `packages/trails-tsc/lib/build-views.ts:49-51` walks only
`app/views`. Components live under `app/components` (Rails' default
`view_component_path`, `vendor/view_component/v4.25.0/lib/view_component/config.rb:106-230`), and their sidecars are found by
`Base.sidecar_files` (`vendor/view_component/v4.25.0/lib/view_component/base.rb:631-686`).

This story owns two outputs:

- the sidecar stand-in modules, with `this` typed as the component class;
- the **component map**: class to source file, `identifier`, sidecar list,
  constructor option names, and `render(new X(...))` sites (found the way
  `renderSite` finds them, `build-views.ts:1076`).

Inline-template emission belongs to `view-component-inline-template`, and the
slot-method interface to `view-component-slot-types`.

## Acceptance criteria

- `trails build` on an app with `app/components/user-card-component.ts` and
  `user-card-component.html.tse` emits a module the loader finds, with a source
  map back to the `.tse`.
- A template that reads a nonexistent component member fails `tsc`.
- The component map is written and lists the constructor option names and
  render sites for a fixture app.
- `watch-views` rebuilds a component template when it changes.
