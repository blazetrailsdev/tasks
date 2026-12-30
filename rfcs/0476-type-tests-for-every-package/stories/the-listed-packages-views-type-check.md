---
title: "The packaged views still on the pending list type-check"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: type-checker-integration
packages: ["trails-tsc"]
deps: ["packaged-views-type-check", "trails-tsc-view-globals-typed-never"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12082
claim: "2026-12-30T18:26:12Z"
assignee: "the-listed-packages-views-type-check"
blocked-by: null
closed-reason: null
---

## Context

`parity/packaged-views-pending.json` lists 13 packages whose shipped views have type errors (`pnpm test:types:views --all`): actionpack 157, devise-i18n 149, devise 96, trailties 70, devise-invitable 40, kaminari 26, actionmailbox 23, devise-security 15, actiontext 14, letter-opener 9, lexxy 4, ember-cli-trails 3, inertia 1. 283 of them are TS2349, "not callable": a helper or a local that only the package's own controller provides is typed `never` on the view. The generator is `packages/trails-tsc/lib/build-views.ts` (`viewTypeErrors`). RFC 0472's `trails-tsc-view-globals-typed-never` and `trails-tsc-views-strict-mode-types-helpers-and-locals-fed-views` are about the same types in an app's views.

## Acceptance criteria

- A packaged view reads its own package's helpers and its controller's assigns with their types.
- The 13 packages leave `parity/packaged-views-pending.json`, or a package that stays has its own story naming its errors.
- Nothing is silenced with a cast in a template.
