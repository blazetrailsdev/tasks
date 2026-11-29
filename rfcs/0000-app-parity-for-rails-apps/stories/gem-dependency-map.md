---
title: "Map a Rails app's Gemfile.lock to trails packages"
status: draft
updated: 2026-11-29
rfc: "0000-app-parity-for-rails-apps"
cluster: parity-surfaces
packages: [app-parity]
deps: [app-parity-package]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The first question a user asks is "can my app even run on trails?". trails ports gems one package at a time (`vendor/sources.ts`, the `packages/*` tree, RFC 0193/0227/0228/0262), but nothing tells a user which of _their_ gems are covered.

## Acceptance criteria

- [ ] A `deps` surface parses `Gemfile.lock` (`GEM`/`GIT`/`PATH` specs, `DEPENDENCIES`) and classifies every gem: `ported` (a published `@blazetrails/*` package, with its ported Rails/gem version), `framework` (part of Rails, covered by the matching package), `not-needed` (dev/test tooling, platform gems, a JS equivalent named in the registry such as `puma` → `rackup`), or `unported`.
- [ ] The gem → package registry is generated from trails (`vendor/sources.ts` + each package's `package.json` gem metadata) and shipped as JSON in the package, so it works offline and versions with the release.
- [ ] Version drift is reported when the lockfile pins a different major/minor than the ported version.
- [ ] Direct dependencies are listed before transitive ones; an `unported` direct dependency is a blocker in the summary.
- [ ] Run against writebook and campfire lockfiles; the output names the gems RFC 0262 ports.
