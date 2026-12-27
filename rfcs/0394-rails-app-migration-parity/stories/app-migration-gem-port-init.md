---
title: "trails-parity gem init: start a gem port as a package with parity config and stubs"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: gem-porting
packages: [app-parity]
deps: [app-migration-gem-port-order, port-scaffold, package-parity-config-owns-marks-and-source]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11955
claim: "2026-12-27T19:18:57Z"
assignee: "app-migration-gem-port-init"
blocked-by: null
closed-reason: null
---

## Context

trails ports a gem as a package with a `mirrors` entry in `package.json`
(`packages/actionpack/package.json:87`), a source in `vendor/sources.ts`, and
a package-owned `parity.config.ts` (RFC 0280,
`package-parity-config-owns-marks-and-source`). None of that is available to
a user porting a gem in their own repo. Stub generation exists for files
(0263 `port-scaffold`, at `rubyFileToTs` paths) and for tests
(`packages/parity/lib/test-compare/generate-stubs.ts`, `it.skip` stubs).

## Acceptance criteria

- [ ] `trails-parity gem init <gem>` fetches the gem source at the version
      pinned in the app's Gemfile.lock (a `GEM` spec from rubygems.org, or a
      `GIT` ref) into a local vendor directory, recording name, version and
      sha.
- [ ] It writes a package directory with `package.json` (`mirrors` pointing at
      that source), a `parity.config.ts` in the 0280 shape, TS stubs at
      `rubyFileToTs` paths through `port-scaffold`'s generator (no second
      generator), and `it.skip` test stubs through `generate-stubs.ts`'s logic.
- [ ] It never overwrites a file and is re-runnable.
- [ ] Test: `gem init` on a small vendored gem (e.g. `vendor/chronic`) produces
      a package that typechecks.
