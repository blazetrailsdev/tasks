---
title: "Vitest: packages that fail in the runtime project import the state they need"
status: in-progress
updated: 2026-12-23
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11765
claim: "2026-12-23T16:03:33Z"
assignee: "vitest-runtime-project-takes-packages-that-import-their-setup"
blocked-by: null
closed-reason: null
---

## Context

trails#11737 tried the packages outside `RUNTIME_PACKAGES` (`vitest.config.ts:866`) in the `runtime` project. These failed there and stayed in `other`, which loads the setups in `otherSetupFiles` (`vitest.config.ts:848`):

- libxml-ruby: 65 tests failed. It needs `packages/nokogiri/test/support/setup-extension.ts`.
- autolink, globalid, html-sanitizer, rack-attack, responders, controller-testing, jbuilder and omniauth-rails-csrf-protection: they failed, and the missing state was not traced.
- trails-tsc: not judged, the trial timed out.

`vitest-runtime-project-takes-remaining-leaf-packages` (trails#11518) did the same for dalli, mini-magick and pg by importing the missing state in the tests.

## Acceptance criteria

- [ ] For each package above, the missing state is named.
- [ ] A package whose tests can import that state explicitly does so and moves to `RUNTIME_PACKAGES`. Any other stays in `other`, and the PR body names the reason.
- [ ] No test is skipped or changed, except to import what it uses.
- [ ] CI still runs every file, and `pnpm guards` passes.
