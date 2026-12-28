---
title: "Bundler.require loads gem ports in devDependencies for the development and test groups"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:26Z"
assignee: "bundler-require-loads-development-and-test-groups"
blocked-by: null
closed-reason: null
---

## Context

`gem "x", group: :development` puts a gem in a Bundler group, and `Bundler.require(*Rails.groups)`
loads that group when the app boots in that environment:
`vendor/ruby/v3.3.11/lib/bundler/runtime.rb:40-75` requires each dependency whose groups meet the
requested ones.

trails writes such a gem to `devDependencies` (`packages/trailties/lib/generators/actions.ts`, the
`group` arm of `gem`), but `packages/ruby-compat/lib/bundler.ts:47` reads only `dependencies`, and only
for the `default` group. So a package added for `development` or `test` is never loaded, and its trailtie
never registers. `Trails.groups()` already passes the environment, which `Bundler.require` ignores.

- state_machines-graphviz's README installs it with `group: :development`
  (`vendor/state-machines-graphviz/v0.3.0/README.md`, "Installation"). The port has to tell users to put
  it in `dependencies`, or `trails state-machines:draw` does not exist (trails#11939).
- `web-console-railtie-and-app-generator-entry` puts `@blazetrails/web-console` in `devDependencies` and
  will meet the same gap.

The operator ruled on 2026-12-01 (`bundler-require-filters-to-blazetrails-ports`) that `Bundler.require`
imports only `@blazetrails/*` ports and has no `require: false` opt-out. This story keeps that ruling.
The reason for it, not loading toolchain packages at boot, also applies here: a generated app's
`devDependencies` hold `@blazetrails/activerecord-cli`, `@blazetrails/trails-tsc` and
`@blazetrails/vite-plugin-trails`
(`packages/trailties/lib/generators/trails/app/templates/package.json.tt:2-6`), which must not load at
boot.

## Converged shape

`Bundler.require(...groups)` loads the `@blazetrails/*` entries of `devDependencies` when the requested
groups include `development` or `test`, as `runtime.rb:40-75` selects by group, and loads only
`dependencies` for any other environment. The toolchain packages above are not loaded.

`package.json` has one `devDependencies` map where a Gemfile has separate groups, so a package there
belongs to both `development` and `test`.

## Acceptance criteria

- [ ] An app with a gem port in `devDependencies` and no import of it loads its trailtie in development
      and test, and not in production.
- [ ] Booting a newly generated app loads none of the three toolchain packages.
- [ ] A gem port in `devDependencies` that is not installed is skipped, as a missing `dependencies` entry
      is today.
- [ ] `packages/state-machines-graphviz/README.md` says to add the package to `devDependencies`.
