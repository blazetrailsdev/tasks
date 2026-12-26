---
title: "Publish @blazetrails/app-parity to npm"
status: done
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: "2026-12-26T17:33:06Z"
assignee: "app-parity-first-npm-release"
blocked-by: null
closed-reason: null
---

## Context

trails#11856 added `packages/app-parity` as a public package, `@blazetrails/app-parity`, and it is not on npm yet (`npm view @blazetrails/app-parity` answers 404). Trusted publishing cannot create a package, so a new one is bootstrapped by an npm org owner first (`docs/releasing.md:82`). Until that is done, the release's "package is bootstrapped" check stops the whole release, not only this package (`docs/releasing.md:35`).

`redis-client-first-npm-release` (RFC 0408) is the same step for `@blazetrails/redis-client` and `@blazetrails/parity`. It does not cover this package.

What has been checked is a publish dry run and a packed install, not an install from npm. The tarball holds 19 files, among them `lib/extract-ruby-app.rb`, which the bin `trails-parity` runs with Ruby.

## Acceptance criteria

- [ ] An npm org owner has run `pnpm release:bootstrap`, and `pnpm release:bootstrap --dry-run` no longer lists `@blazetrails/app-parity`. This is an operator step.
- [ ] A released version contains `@blazetrails/app-parity`, published through trusted publishing.
- [ ] A scratch project outside the monorepo installs that version from npm and runs `trails-parity` against a small Rails app with a `parity.config.ts`, with Ruby 3.3 or later and `prism` installed.
- [ ] In the same project, `trails-parity` without Ruby on `PATH` prints its one-line message and exits non-zero.
