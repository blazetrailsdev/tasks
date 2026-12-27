---
title: "release-registry-check-imports-typescript-source-packages"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

The Release run for `v0.1.0-alpha0.19` (Actions run 51849611870, 2026-12-25) published every package, then its Registry check job failed. `Point latest at the alpha` was skipped and `Dist-tags agree` was cancelled, so `latest` still names `0.1.0-alpha0.18`.

The only failure it printed:

    @blazetrails/app-parity does not load: ... ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING
    .../node_modules/@blazetrails/app-parity/lib/config.ts

`scripts/release/registry-smoke.mjs` imports, with plain Node, every installed package whose manifest has a `.` export or `main`. `packages/app-parity/package.json` exports `"."` as `./lib/config.ts`: the package ships TypeScript source on purpose, and its bin loads it through `tsx` (trails#11856). Node refuses to strip types under `node_modules`. `@blazetrails/parity` ships source too, but has no `.` export, so the script skips it.

`trails-parity` and `parity` both start from an npm install of `0.1.0-alpha0.19`; only the plain import fails. Every later release fails the same way until this is fixed.

`release.yml` runs the check from the tag, so re-running the failed job for `v0.1.0-alpha0.19` cannot pick up a fix made on `main`.

## Acceptance criteria

- [ ] `scripts/release/registry-check.sh` passes against a published version that contains `@blazetrails/app-parity`.
- [ ] A package that ships TypeScript source is still loaded by the check, the way its users load it (through `tsx`), and not skipped.
- [ ] A package that is meant to ship built JavaScript but exports a `.ts` file still fails the check.
- [ ] `latest` names the released alpha again, through the next release or an operator's `npm dist-tag`.
