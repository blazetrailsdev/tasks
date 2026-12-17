---
title: "Trails::Info.properties is an Array with every Rails property"
status: draft
updated: 2026-12-17
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Seen while re-pinning `info.rb` in trails#11520, which covered only `to_html`.
`packages/trailties/lib/info.ts` differs from
`vendor/rails/v8.1.4.1/railties/lib/rails/info.rb` in two ways:

- **Invented `PropertyList` class.** Rails has `mattr_accessor :properties, default: []`
  (`info.rb:10`), a plain Array whose singleton class defines `names` and `value_for`
  (`info.rb:12-22`). The port exports a `PropertyList` class with an `entries` field,
  plus hand-written `properties` / `setProperties` members on both sides.
- **Missing properties.** The port registers only "Trails version" and "Environment".
  Rails (`info.rb:67-118`) also registers "Ruby version", "RubyGems version",
  "Rack version", "JavaScript Runtime", "Middleware", "Application root",
  "Database adapter" and "Database schema version". `/trails/info/properties` and
  `bin/trails about` therefore omit them.

`property` evaluates its block synchronously and swallows any exception, but the schema
version read (`migration_context.current_version`, `info.rb:115-117`) is async in trails,
so it needs an awaited step.

## Acceptance criteria

- [ ] `Info.properties` is an Array built with `mattrAccessor`, with `names` and
      `valueFor` on that array; `PropertyList`, `entries` and `setProperties` are gone.
- [ ] Every property in `info.rb:67-118` with a trails equivalent is registered in Rails
      order. RubyGems is out of scope (CLAUDE.md, "RubyGems is not ported").
- [ ] The schema version is read without a floating promise.
- [ ] The three test files that construct `PropertyList` (`trails-info.test.ts`,
      `trails-info.trails.test.ts`, `trails-info-controller.test.ts`) use the array.
