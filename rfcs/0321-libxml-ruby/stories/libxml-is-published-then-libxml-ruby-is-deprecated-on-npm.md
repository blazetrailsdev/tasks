---
title: "Publish @blazetrails/libxml, then deprecate @blazetrails/libxml-ruby on npm"
status: draft
updated: 2026-12-31
rfc: "0321-libxml-ruby"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#12104 renamed `@blazetrails/libxml-ruby` to `@blazetrails/libxml` (`packages/libxml/package.json`). On 2026-12-31, `npm view @blazetrails/libxml` answers 404, and `@blazetrails/libxml-ruby` is published up to `0.1.0-alpha0.21` with no deprecation notice.

The order matters. `@blazetrails/activesupport` at `0.1.0-alpha0.21` lists `@blazetrails/libxml-ruby` as its peer, and on `main` it imports and lists `@blazetrails/libxml` (`packages/activesupport/package.json:335`, `packages/activesupport/lib/xml-mini/libxml.ts:4`). Deprecating the old name before a release carries the new one would send users to a package their ActiveSupport does not load.

npm accepts a Trusted Publisher only on a package that already exists, so the release workflow cannot create the new one (`docs/releasing.md:175`, "Adding a package"). Both npm steps need the operator's npm login.

## Acceptance criteria

- The operator runs `pnpm release:bootstrap`, which creates `@blazetrails/libxml` on npm and adds its Trusted Publisher. This happens before the next release tag is pushed.
- The next release publishes `@blazetrails/libxml` and `@blazetrails/activesupport` at one version.
- Only after that, the operator runs `npm deprecate @blazetrails/libxml-ruby "Renamed to @blazetrails/libxml. Upgrade all @blazetrails/* packages together when you switch."`
- `npm view @blazetrails/libxml-ruby deprecated` prints that message.
