---
title: "flipper: compile the UI views with Erubi's escape mode"
status: in-progress
updated: 2027-01-02
rfc: "0407-flipper-gem-port"
cluster: null
packages: []
deps:
  - flipper-ui-core
deps-rfc: []
est-loc: null
priority: null
pr: trails#12216
claim: "2027-01-02T12:31:41Z"
assignee: "flipper-cloud-refill-empty-memory-on-each-adapter"
blocked-by: null
closed-reason: null
---

## Context

`Flipper::UI::Action#view` compiles a view with `Erubi::Engine.new(path.read, escape: true)`
(`vendor/flipper/v1.5.1/lib/flipper/ui/action.rb`, `def view`): `<%= %>` HTML-escapes its
value and `<%== %>` prints it raw.

The port (`packages/flipper/lib/ui/action.ts`, `view`) renders the module that
`trails-tsc-views build-templates` compiles beside the template. That command
(`packages/trails-tsc/lib/build-templates.ts`, `compileTemplate`) has one mode, stdlib
ERB: `<%= %>` prints its value unescaped. It also picks up only `.tt` and `USAGE` files
in a directory, so a `lib/ui/views` directory of `.tse` files compiles to nothing.

No view ships yet. The first ones come with `flipper-ui-features`, and compiled in this
mode they would print feature names unescaped (XSS).

## Acceptance criteria

- `build-templates` has an option that compiles `.tse` files in a directory the way Erubi
  does with `escape: true`: `<%= %>` escapes with `CGI.escapeHTML`'s table, `<%== %>` does
  not, and a tag alone on its line is trimmed as Erubi's default `trim: true` does.
- Its default behaviour for `.tt` and `USAGE` is unchanged.
- flipper's `build:templates` script compiles `lib/ui/views` with it, and the
  `@missingRailsArgs new` receipt on `Action#view` is removed.
- A test renders `<script>` through both tags.
- `layout.erb:70`'s `<%== yield %>` compiles to an awaited call of the block `Action#view`
  passes as `_` (trails#12164), and a test compiles a layout and an inner view and renders
  one inside the other. Today's test hand-writes the compiled modules.
