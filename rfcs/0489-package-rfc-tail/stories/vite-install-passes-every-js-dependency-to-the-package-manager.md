---
title: "vite:install installs every js_dependencies entry, as the gem does"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["vite-trails"]
deps:
  - toolchain-moves-to-vitest-5-and-vite-8
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

`ViteRuby::CLI::Install#install_js_dependencies` (`vendor/vite_ruby/v3.11.1/vite_ruby/lib/vite_ruby/cli/install.rb:85-101`) passes every `js_dependencies` entry to `install_js_packages`, and `vite_rails`' prepend (`vite_rails/lib/vite_rails/cli.rb:24-60`) does not override that.

trails#11404 added an `installJsPackages` override to the `CLI::Install` prepend (`packages/vite-trails/lib/cli.ts:150-163`) that drops a package the app's `package.json` already declares. It exists because the gem's `DEFAULT_VITE_VERSION` is `^8.0.0` while a generated app declares `vite ^7.0.0`: installing both resolved `@blazetrails/trailties` into two copies. `toolchain-moves-to-vitest-5-and-vite-8` moves trails to Vite 8 and removes that reason.

## Acceptance criteria

- The `installJsPackages` override and its `@noRailsEquivalent PERMANENT` receipt are deleted from `packages/vite-trails/lib/cli.ts`, so the gem's method runs as written.
- The app generator's `vite` and `vite-plugin-ruby` specifiers match `ViteAssets`' defaults.
- `scripts/generated-app-smoke.sh` passes, and the generated app resolves one copy of `@blazetrails/trailties`.
