---
title: "Enroll writebook in parity:api via APP_PACKAGE_ROOTS"
status: ready
updated: 2027-01-01
rfc: "0492-parity-checks-give-right-answers"
cluster: app-comparison
packages: ["app-parity", "parity"]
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

`pnpm parity:app` (`scripts/parity/app-compare/`, trails#10907) checks only that names exist. It does not check call sets or arguments. trails#10888 (RFC 0262) adds `APP_PACKAGE_ROOTS` and `packageRootDir` to `scripts/api-compare/config.ts`. That enrolls `examples/campfire` in the full `parity:api` stack through a `vendor/sources.ts` entry with `libPath: "app"`.

## Acceptance criteria

- After trails#10888 merges, `writebook` in `vendor/sources.ts` gets a package entry (`libPath: "app"`, with `lib` under `extraLibPaths`), and `APP_PACKAGE_ROOTS` maps `writebook` to `examples/electron-writebook`.
- `pnpm parity:api` extracts and compares writebook, including `parity:api:calls` and `parity:api:calls:args`.
- New mismatch rows are converged or reviewed. None are baselined only to make the run green.
- `parity:app` keeps the test comparison until `parity:test` can read an app's `test/` tree. Delete the API half of `parity:app` once `parity:api` covers it.

## Re-checked 2027-01-01

Against trails `a376c22157`. Read in the code, not run. Where this note and the text above disagree, this note is current.

trails#10888 is merged. `writebook` in `vendor/sources.ts` still has `packages: []`, and `APP_PACKAGE_ROOTS` (`packages/parity/lib/api-compare/config.ts:189`) lists only `chat`. `writebook-adopts-app-parity` in RFC 0394 waits for this story, and three more ready stories there wait for that one.
